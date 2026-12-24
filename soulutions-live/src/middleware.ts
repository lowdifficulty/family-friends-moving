import { NextResponse, type NextRequest } from "next/server";
import { ATTRIBUTION_COOKIE, MAX_AGE_MS, attributionFromUrl } from "@/lib/attribution";

/** On an ad landing, keep the click in a 30-day first-party cookie as well as localStorage. */
export function middleware(request: NextRequest) {
  const res = NextResponse.next();
  const url = request.nextUrl;
  const click = attributionFromUrl(url.search, url.pathname, request.headers.get("referer") ?? "", url.hostname, new Date());
  if (click) {
    res.cookies.set(ATTRIBUTION_COOKIE, JSON.stringify(click), { // Next.js encodes the value
      maxAge: MAX_AGE_MS / 1000,
      httpOnly: true,
      secure: url.protocol === "https:",
      sameSite: "lax",
      path: "/",
    });
  }
  return res;
}

export const config = { matcher: ["/((?!api|_next|images|favicon|robots.txt|sitemap.xml|og-image.jpg).*)"] };
