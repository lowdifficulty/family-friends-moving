import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";
import { ATTRIBUTION_COOKIE } from "@/lib/attribution";

describe("middleware", () => {
  it("stores an ad click in a 30-day first-party cookie (Safari wipes localStorage after 7 days)", () => {
    const res = middleware(new NextRequest("https://soulutions.live/retreats?utm_source=meta&fbclid=FB1"));
    const header = res.headers.get("set-cookie") ?? "";
    expect(header).toContain(`${ATTRIBUTION_COOKIE}=`);
    expect(header.toLowerCase()).toContain("max-age=2592000");
    expect(header.toLowerCase()).toContain("httponly");
    const value = JSON.parse(res.cookies.get(ATTRIBUTION_COOKIE)!.value);
    expect(value).toMatchObject({ utm_source: "meta", fbclid: "FB1", landingPath: "/retreats" });
  });

  it("leaves an organic visit's cookie alone", () => {
    const res = middleware(new NextRequest("https://soulutions.live/about"));
    expect(res.headers.get("set-cookie")).toBeNull();
  });
});
