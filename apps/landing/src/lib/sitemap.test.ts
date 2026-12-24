import { describe, expect, it } from "vitest";
import { LOCALES, PAGES } from "./site.ts";
import { APP_PAGES, sitemapXml } from "./sitemap.ts";

describe("sitemapXml", () => {
  const locs = [...sitemapXml("https://site.test").matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);

  it("lists each landing page in every language", () => {
    expect(locs).toHaveLength(Object.keys(PAGES).length * LOCALES.length + APP_PAGES.length);
    expect(locs).toContain("https://site.test/pricing");
    expect(locs).toContain("https://site.test/ar/pricing");
  });

  it("lists the app's public pages once, without an Arabic address", () => {
    expect(locs).toContain("https://site.test/explore");
    expect(locs).toContain("https://site.test/request-access");
    expect(locs).not.toContain("https://site.test/ar/explore");
  });
});
