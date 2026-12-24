import { describe, expect, it } from "vitest";
import { ContactError, crmUrl, parseContact } from "@/lib/contact";

const valid = { name: "  Ana  Lopez ", email: " Ana@Example.COM ", phone: "(555) 123-4567", message: "Hello there", sourcePath: "/retreats" };

describe("parseContact", () => {
  it("passes valid input through, trimmed, with the email lowercased", () => {
    expect(parseContact(valid)).toEqual({ name: "Ana Lopez", email: "ana@example.com", phone: "(555) 123-4567", message: "Hello there", sourcePath: "/retreats" });
  });

  it("drops a bot that filled in the hidden hp_extra field", () => {
    expect(parseContact({ ...valid, hp_extra: "x" })).toBeNull();
  });

  it("keeps a real person whose browser autofilled a company", () => {
    expect(parseContact({ ...valid, company: "Acme Inc" })?.email).toBe("ana@example.com");
  });

  it("rejects a bad email", () => {
    expect(() => parseContact({ ...valid, email: "nope" })).toThrow(new ContactError("Please enter a valid email address."));
  });

  it("rejects an empty message", () => {
    expect(() => parseContact({ ...valid, message: "  " })).toThrow(new ContactError("Please enter a message."));
  });

  it("rejects a short phone number but allows a blank one", () => {
    expect(() => parseContact({ ...valid, phone: "555-1234" })).toThrow(new ContactError("Please enter a 10-digit phone number, or leave it blank."));
    expect(parseContact({ ...valid, phone: "" })?.phone).toBe("");
  });

  it("falls back to / for an unsafe source path", () => {
    expect(parseContact({ ...valid, sourcePath: "javascript:alert(1)" })?.sourcePath).toBe("/");
  });

  it("keeps known attribution keys and drops unknown ones", () => {
    const out = parseContact({ ...valid, attribution: { gclid: "g1", utm_source: "google", evil: "x", landingPath: "/", capturedAt: "2026-12-24T12:00:00.000Z" } });
    expect(out?.attribution).toEqual({ gclid: "g1", utm_source: "google", landingPath: "/", capturedAt: "2026-12-24T12:00:00.000Z" });
  });

  it("leaves attribution out when there is none", () => {
    expect(parseContact({ ...valid, attribution: "junk" })).not.toHaveProperty("attribution");
  });

  it("uses a generic name when none is given", () => {
    expect(parseContact({ ...valid, name: "" })?.name).toBe("Website visitor");
  });
});

describe("crmUrl", () => {
  it("defaults to the soulutions-live account on rx.center", () => {
    expect(crmUrl({})).toBe("https://rx.center/api/contact?account=soulutions-live");
  });
  it("uses the configured URL and account", () => {
    expect(crmUrl({ RX_CENTER_URL: "https://staging.rx.center/", RX_CENTER_ACCOUNT: "test acct" })).toBe("https://staging.rx.center/api/contact?account=test%20acct");
  });
});
