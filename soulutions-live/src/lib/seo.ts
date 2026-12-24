import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

export function pageMetadata(input: { path: string; title: string; description?: string; image?: string }): Metadata {
  const url = absoluteUrl(input.path);
  const image = input.image ?? SITE.ogImage;
  return {
    title: { absolute: input.title },
    ...(input.description ? { description: input.description } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: input.title,
      ...(input.description ? { description: input.description } : {}),
      url,
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      ...(input.description ? { description: input.description } : {}),
      images: [image],
    },
  };
}

const ORG_ID = `${SITE.url}/#organization`;
const PERSON_ID = `${SITE.url}/#founder`;

/** Who runs the site: on every page so search engines tie the pages together. */
export function organizationJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/images/emblem.webp`,
      slogan: SITE.tagline,
      founder: { "@id": PERSON_ID },
    },
    { "@context": "https://schema.org", "@type": "WebSite", url: SITE.url, name: SITE.name, publisher: { "@id": ORG_ID } },
  ];
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.founder,
    jobTitle: "CEO & Founder",
    worksFor: { "@id": ORG_ID },
    url: absoluteUrl("/about"),
  };
}
