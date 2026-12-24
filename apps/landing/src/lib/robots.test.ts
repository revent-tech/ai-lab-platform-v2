import { describe, expect, it } from "vitest";
import { robotsTxt } from "./robots.ts";

describe("robotsTxt", () => {
  it("keeps crawlers out of the app and links the sitemap", () => {
    const lines = robotsTxt({ siteUrl: "https://site.test", noindex: false }).split("\n");
    expect(lines).toContain("Allow: /");
    for (const path of ["/app/", "/admin/", "/api/", "/invite/", "/equity/", "/launch/"]) {
      expect(lines).toContain(`Disallow: ${path}`);
    }
    expect(lines).not.toContain("Disallow: /");
    expect(lines).toContain("Sitemap: https://site.test/sitemap.xml");
  });

  it("disallows everything on a noindex site", () => {
    expect(robotsTxt({ siteUrl: "https://site.test", noindex: true })).toBe(
      "User-agent: *\nDisallow: /\n",
    );
  });
});
