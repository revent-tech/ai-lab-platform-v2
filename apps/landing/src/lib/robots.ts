/**
 * Paths of the app that crawlers must skip. In production the app shares this site's domain and
 * this robots.txt replaces the app's own, so keep the list equal to the app's `src/app/robots.ts`.
 */
export const APP_DISALLOWED = [
  "/app/",
  "/admin/",
  "/onboarding/",
  "/workspaces/",
  "/api/",
  "/uat/",
  "/go-live",
  "/tech-roadmap",
  "/reventagents",
  "/invite/",
  "/equity/",
  "/forgot-password",
  "/reset-password",
  "/launch/",
];

/** The robots.txt text. With `noindex` (staging) it disallows the whole site. */
export function robotsTxt({ siteUrl, noindex }: { siteUrl: string; noindex: boolean }) {
  if (noindex) return "User-agent: *\nDisallow: /\n";
  const rules = APP_DISALLOWED.map((path) => `Disallow: ${path}`).join("\n");
  return `User-agent: *\nAllow: /\n${rules}\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}
