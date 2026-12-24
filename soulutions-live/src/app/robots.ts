import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE, isIndexableHost } from "@/lib/site";

/** Search engines may crawl soulutions.live only; the vercel.app link is kept out of Google. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host") ?? "";
  if (!isIndexableHost(host)) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: `${SITE.url}/sitemap.xml` };
}
