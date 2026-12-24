/** Facts used across the site, metadata and structured data. */
export const SITE = {
  name: "soulutions.live",
  /** TODO(client): the legal operator's name for the privacy policy and terms. */
  legalName: "soulutions.live",
  tagline: "People • Planet • Brighter Tomorrows",
  founder: "Dr. David Bokovoy",
  /** Canonical origin. The site runs on a vercel.app link until this domain is connected. */
  url: "https://soulutions.live",
  /** TODO(client): public contact email. */
  email: "hello@soulutions.live",
  /** TODO(client): phone number. Call and text options stay hidden while this is null. */
  phone: null as string | null,
  ogImage: "/og-image.jpg",
} as const;

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/network", label: "Network" },
  { href: "/retreats", label: "Retreats" },
  { href: "/books", label: "Books" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

/** Only the real domain may be indexed; vercel.app previews and anything else stay out of search. */
export function isIndexableHost(host: string): boolean {
  return /^(www\.)?soulutions\.live$/.test(host.toLowerCase().replace(/:\d+$/, ""));
}
