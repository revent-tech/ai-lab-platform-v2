import { NOINDEX, SITE_URL } from "../lib/site.ts";

export const GET = () =>
  new Response(
    NOINDEX
      ? "User-agent: *\nDisallow: /\n"
      : `User-agent: *\nAllow: /\nDisallow: /app/\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    { headers: { "Content-Type": "text/plain" } },
  );
