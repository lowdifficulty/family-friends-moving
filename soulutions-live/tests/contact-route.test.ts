import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";
import { ATTRIBUTION_COOKIE } from "@/lib/attribution";

const crm = vi.fn();
beforeEach(() => {
  crm.mockReset();
  crm.mockResolvedValue(new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", crm);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => vi.unstubAllGlobals());

const json = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("https://soulutions.live/api/contact", { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
const form = (fields: Record<string, string>) =>
  new Request("https://soulutions.live/api/contact", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(fields).toString() });
const sent = () => JSON.parse(crm.mock.calls[0][1].body as string);
const lead = { name: "Ana", email: "ana@example.com", message: "Hello", sourcePath: "/contact" };

describe("POST /api/contact", () => {
  it("tells the visitor which address to email when the CRM fails", async () => {
    crm.mockResolvedValue(new Response("no", { status: 500 }));
    const res = await POST(json(lead));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe("We couldn't send your message. Please try again, or email us at hello@soulutions.live.");
  });

  it("accepts a plain form post (no JavaScript) and redirects to the thank-you page", async () => {
    const res = await POST(form(lead));
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/contact/sent");
    expect(sent()).toMatchObject({ name: "Ana", email: "ana@example.com", message: "Contact form: Hello", sourcePath: "/contact" });
  });

  it("redirects a plain form post to the not-sent page when the CRM fails", async () => {
    crm.mockResolvedValue(new Response("no", { status: 500 }));
    const res = await POST(form(lead));
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/contact/not-sent");
  });

  it("redirects a plain form post with a bad email to the not-sent page without calling the CRM", async () => {
    const res = await POST(form({ ...lead, email: "nope" }));
    expect(res.headers.get("location")).toBe("/contact/not-sent");
    expect(crm).not.toHaveBeenCalled();
  });

  it("falls back to the ad-click cookie when the browser sent no attribution", async () => {
    const click = { gclid: "G1", landingPath: "/", capturedAt: new Date(Date.now() - 10 * 86_400_000).toISOString() };
    await POST(json(lead, { Cookie: `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(click))}` }));
    expect(sent().attribution).toMatchObject({ gclid: "G1" });
  });

  it("ignores an ad-click cookie older than 30 days", async () => {
    const click = { gclid: "G1", landingPath: "/", capturedAt: new Date(Date.now() - 31 * 86_400_000).toISOString() };
    await POST(json(lead, { Cookie: `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(click))}` }));
    expect(sent().attribution).toBeUndefined();
  });
});

describe("ad cookie round trip", () => {
  it("reads back the exact cookie the middleware set on the ad landing", async () => {
    const { middleware } = await import("@/middleware");
    const { NextRequest } = await import("next/server");
    const setCookie = middleware(new NextRequest("https://soulutions.live/?utm_source=google&gclid=RT1")).headers.get("set-cookie")!;
    const pair = setCookie.split(";")[0];
    await POST(json(lead, { Cookie: pair }));
    expect(sent().attribution).toMatchObject({ utm_source: "google", gclid: "RT1" });
  });
});
