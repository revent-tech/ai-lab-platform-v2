import { LOCALES, PAGES, localePath } from "./site.ts";

/** The sitemap: every landing page in each language. */
export function sitemapXml(siteUrl: string) {
  const urls = Object.values(PAGES).flatMap((path) =>
    LOCALES.map((locale) => {
      const alternates = LOCALES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl + localePath(l, path)}"/>`,
      ).join("\n");
      return `  <url>\n    <loc>${siteUrl + localePath(locale, path)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl + path}"/>\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
