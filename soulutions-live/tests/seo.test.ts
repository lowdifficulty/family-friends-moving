import { describe, expect, it } from "vitest";
import { absoluteUrl, isIndexableHost } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import sitemap from "@/app/sitemap";

describe("absoluteUrl", () => {
  it("uses the bare domain for the home page", () => {
    expect(absoluteUrl("/")).toBe("https://soulutions.live");
  });
  it("appends other paths", () => {
    expect(absoluteUrl("/books")).toBe("https://soulutions.live/books");
  });
});

describe("isIndexableHost", () => {
  it("allows the real domain with or without www", () => {
    expect(isIndexableHost("soulutions.live")).toBe(true);
    expect(isIndexableHost("www.soulutions.live")).toBe(true);
  });
  it("keeps preview and unknown hosts out of search", () => {
    expect(isIndexableHost("soulutions-live.vercel.app")).toBe(false);
    expect(isIndexableHost("evilsoulutions.live")).toBe(false);
    expect(isIndexableHost("")).toBe(false);
  });
});

describe("pageMetadata", () => {
  it("points the canonical at the real domain", () => {
    const meta = pageMetadata({ path: "/about", title: "T" });
    expect(meta.alternates?.canonical).toBe("https://soulutions.live/about");
  });
});

describe("sitemap", () => {
  it("lists the home page on the real domain", () => {
    expect(sitemap().map((e) => e.url)).toContain("https://soulutions.live");
  });
});

describe("sitemap pages", () => {
  it("lists all nine public pages", () => {
    expect(sitemap().map((e) => e.url.replace("https://soulutions.live", "") || "/")).toEqual([
      "/",
      "/about",
      "/services",
      "/retreats",
      "/books",
      "/network",
      "/contact",
      "/privacy-policy",
      "/terms-and-conditions",
    ]);
  });
});
