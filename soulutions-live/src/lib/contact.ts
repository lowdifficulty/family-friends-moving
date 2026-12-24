/** Checks a form submission before it goes to RX Center. Pure, so it is unit tested. */
import { ATTRIBUTION_KEYS, cleanValue, type Attribution } from "./attribution";
import { SITE } from "./site";

/** Shown when the CRM is down or rejects a lead. */
export const SEND_FAILED = `We couldn't send your message. Please try again, or email us at ${SITE.email}.`;

/** The hidden bot-trap field. Named so browser autofill leaves it alone. */
export const HONEYPOT = "hp_extra";

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
  sourcePath: string;
  attribution?: Attribution;
};

export class ContactError extends Error {}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PATH = /^\/[a-z0-9/_-]*$/i;

function line(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function attributionOf(raw: unknown): Attribution | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const o = raw as Record<string, unknown>;
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = cleanValue(o[key]);
    if (v) out[key] = v;
  }
  if (!Object.keys(out).length) return undefined;
  const landingPath = cleanValue(o.landingPath);
  if (landingPath && PATH.test(landingPath)) out.landingPath = landingPath;
  const capturedAt = cleanValue(o.capturedAt);
  if (capturedAt) out.capturedAt = capturedAt;
  const referrerHost = cleanValue(o.referrerHost);
  if (referrerHost) out.referrerHost = referrerHost;
  return out;
}

/** Returns null for a bot (the hidden field was filled in). */
export function parseContact(raw: unknown): ContactInput | null {
  const o = (raw ?? {}) as Record<string, unknown>;
  if (line(o[HONEYPOT], 200)) return null;
  const email = line(o.email, 120).toLowerCase();
  const message = typeof o.message === "string" ? o.message.trim().slice(0, 2000) : "";
  const phone = line(o.phone, 30);
  if (!EMAIL.test(email)) throw new ContactError("Please enter a valid email address.");
  if (!message) throw new ContactError("Please enter a message.");
  if (phone && phone.replace(/\D/g, "").length < 10) throw new ContactError("Please enter a 10-digit phone number, or leave it blank.");
  const path = line(o.sourcePath, 200);
  const attribution = attributionOf(o.attribution);
  return {
    name: line(o.name, 120) || "Website visitor",
    email,
    phone,
    message,
    sourcePath: PATH.test(path) ? path : "/",
    ...(attribution ? { attribution } : {}),
  };
}

/** Where leads go: the site's sub-account in the RX Center CRM. */
export function crmUrl(env: { RX_CENTER_URL?: string; RX_CENTER_ACCOUNT?: string }): string {
  const base = (env.RX_CENTER_URL || "https://rx.center").replace(/\/+$/, "");
  const account = env.RX_CENTER_ACCOUNT || "soulutions-live";
  return `${base}/api/contact?account=${encodeURIComponent(account)}`;
}
