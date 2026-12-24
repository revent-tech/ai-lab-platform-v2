import { describe, expect, it } from "vitest";
import { robotsTxt } from "./robots.ts";

describe("robotsTxt", () => {
  it("keeps crawlers out of the app and links the sitemap", () => {
    const lines = robotsTxt({ siteUrl: "https://site.test", noindex: false }).split("\n");
    expect(lines).toContain("Allow: /");
    // Written out rather than read from APP_DISALLOWED, so that dropping a path fails here.
    expect(lines.filter((line) => line.startsWith("Disallow:"))).toEqual([
      "Disallow: /app/",
      "Disallow: /admin/",
      "Disallow: /onboarding/",
      "Disallow: /workspaces/",
      "Disallow: /api/",
      "Disallow: /uat/",
      "Disallow: /go-live",
      "Disallow: /tech-roadmap",
      "Disallow: /reventagents",
      "Disallow: /invite/",
      "Disallow: /equity/",
      "Disallow: /forgot-password",
      "Disallow: /reset-password",
      "Disallow: /launch/",
    ]);
    expect(lines).toContain("Sitemap: https://site.test/sitemap.xml");
  });

  it("disallows everything on a noindex site", () => {
    expect(robotsTxt({ siteUrl: "https://site.test", noindex: true })).toBe(
      "User-agent: *\nDisallow: /\n",
    );
  });
});
