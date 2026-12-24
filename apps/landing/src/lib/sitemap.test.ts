import { describe, expect, it } from "vitest";
import { LOCALES, PAGES } from "./site.ts";
import { sitemapXml } from "./sitemap.ts";

describe("sitemapXml", () => {
  const locs = [...sitemapXml("https://site.test").matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);

  it("lists each landing page in every language", () => {
    expect(locs).toHaveLength(Object.keys(PAGES).length * LOCALES.length);
    expect(locs).toContain("https://site.test/pricing");
    expect(locs).toContain("https://site.test/ar/pricing");
    expect(locs).toContain("https://site.test/ar/explore");
  });
});
