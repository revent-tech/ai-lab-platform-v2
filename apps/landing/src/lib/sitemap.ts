import { LOCALES, PAGES, localePath } from "./site.ts";

/**
 * Public pages that the app serves on this site's domain. This sitemap replaces the app's own, so
 * they are listed here. They have one address for both languages.
 */
export const APP_PAGES = ["/explore", "/request-access"];

/** The sitemap: every landing page in each language, then the app's public pages. */
export function sitemapXml(siteUrl: string) {
  const landing = Object.values(PAGES).flatMap((path) =>
    LOCALES.map((locale) => {
      const alternates = LOCALES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl + localePath(l, path)}"/>`,
      ).join("\n");
      return `  <url>\n    <loc>${siteUrl + localePath(locale, path)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl + path}"/>\n  </url>`;
    }),
  );
  const app = APP_PAGES.map((path) => `  <url>\n    <loc>${siteUrl + path}</loc>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...landing, ...app].join("\n")}\n</urlset>\n`;
}
