/**
 * Ad attribution carried from the landing URL to a form submission. Same keys
 * as RX Center (src/lib/attribution/index.ts), which sanitizes and stores it
 * with the lead. Pure apart from the Storage handed in.
 */
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "site_source",
  "placement",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>> & {
  landingPath?: string;
  capturedAt?: string;
  referrerHost?: string;
};

export const STORAGE_KEY = "sl-attribution";
export const MAX_AGE_MS = 30 * 24 * 3600 * 1000;
const MAX_VALUE = 200;

export function cleanValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
  return text ? text.slice(0, MAX_VALUE) : undefined;
}

/** The ad click in this URL, or null when the visit didn't come from an ad. */
export function attributionFromUrl(search: string, path: string, referrer: string, ownHost: string, now: Date): Attribution | null {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = cleanValue(params.get(key));
    if (v) out[key] = v;
  }
  if (!Object.keys(out).length) return null;
  out.landingPath = cleanValue(path) ?? "/";
  out.capturedAt = now.toISOString();
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (host && host !== ownHost.toLowerCase()) out.referrerHost = host;
  } catch {
    // no referrer, or not a URL
  }
  return out;
}

export function saveAttribution(a: Attribution, storage: Storage | null): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(a));
  } catch {
    // storage blocked: the form still works, without attribution
  }
}

/** First-party cookie set by middleware on ad landings; Safari keeps it 30 days, unlike localStorage. */
export const ATTRIBUTION_COOKIE = "sl_attr";

/** The click in the cookie value, if it is under 30 days old. */
export function attributionFromCookie(value: string | undefined, now: Date): Attribution | undefined {
  if (!value) return undefined;
  let decoded: string;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    return undefined;
  }
  return loadAttribution({ getItem: () => decoded } as unknown as Storage, now);
}

/** The stored click if it is under 30 days old. */
export function loadAttribution(storage: Storage | null, now: Date): Attribution | undefined {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const a = JSON.parse(raw) as Attribution;
    const t = Date.parse(a?.capturedAt ?? "");
    if (!Number.isFinite(t) || now.getTime() - t > MAX_AGE_MS) return undefined;
    return a;
  } catch {
    return undefined;
  }
}

/** window.localStorage, or null where reading it throws. */
export function browserStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}
