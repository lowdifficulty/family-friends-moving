import { describe, expect, it } from "vitest";
import { attributionFromUrl, loadAttribution, saveAttribution, MAX_AGE_MS } from "@/lib/attribution";

const NOW = new Date("2026-12-24T12:00:00.000Z");
const DAY = 24 * 3600 * 1000;

function memoryStorage(): Storage {
  const m = new Map<string, string>();
  return {
    get length() { return m.size; },
    clear: () => m.clear(),
    getItem: (k) => (m.has(k) ? m.get(k)! : null),
    key: (i) => [...m.keys()][i] ?? null,
    removeItem: (k) => void m.delete(k),
    setItem: (k, v) => void m.set(k, String(v)),
  };
}

const throwing = {
  get length(): number { throw new Error("blocked"); },
  clear() { throw new Error("blocked"); },
  getItem() { throw new Error("blocked"); },
  key() { throw new Error("blocked"); },
  removeItem() { throw new Error("blocked"); },
  setItem() { throw new Error("blocked"); },
} as Storage;

describe("attributionFromUrl", () => {
  it("keeps the ad keys, landing path and time of an ad click", () => {
    expect(attributionFromUrl("?utm_source=meta&fbclid=abc", "/retreats", "", "soulutions.live", NOW)).toEqual({
      utm_source: "meta",
      fbclid: "abc",
      landingPath: "/retreats",
      capturedAt: NOW.toISOString(),
    });
  });

  it("returns null for an organic visit so it never overwrites a stored click", () => {
    expect(attributionFromUrl("?ref=x", "/", "https://google.com/", "soulutions.live", NOW)).toBeNull();
  });

  it("records the referring host when it is another site", () => {
    const a = attributionFromUrl("?gclid=1", "/", "https://l.instagram.com/x", "soulutions.live", NOW);
    expect(a?.referrerHost).toBe("l.instagram.com");
  });

  it("cuts long values to 200 characters", () => {
    const a = attributionFromUrl(`?utm_campaign=${"x".repeat(300)}`, "/", "", "soulutions.live", NOW);
    expect(a?.utm_campaign).toHaveLength(200);
  });
});

describe("saved attribution", () => {
  it("is still attached 10 days later", () => {
    const s = memoryStorage();
    saveAttribution({ gclid: "g", capturedAt: new Date(NOW.getTime() - 10 * DAY).toISOString() }, s);
    expect(loadAttribution(s, NOW)?.gclid).toBe("g");
  });

  it("is dropped after 30 days", () => {
    const s = memoryStorage();
    saveAttribution({ gclid: "g", capturedAt: new Date(NOW.getTime() - MAX_AGE_MS - DAY).toISOString() }, s);
    expect(loadAttribution(s, NOW)).toBeUndefined();
  });

  it("does nothing when storage is blocked or missing", () => {
    expect(() => saveAttribution({ gclid: "g", capturedAt: NOW.toISOString() }, throwing)).not.toThrow();
    expect(loadAttribution(throwing, NOW)).toBeUndefined();
    expect(() => saveAttribution({ gclid: "g" }, null)).not.toThrow();
    expect(loadAttribution(null, NOW)).toBeUndefined();
  });

  it("ignores garbage in storage", () => {
    const s = memoryStorage();
    s.setItem("sl-attribution", "{not json");
    expect(loadAttribution(s, NOW)).toBeUndefined();
  });
});
