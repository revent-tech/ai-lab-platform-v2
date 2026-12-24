import { SITE_URL } from "../lib/site.ts";
import { sitemapXml } from "../lib/sitemap.ts";

export const GET = () =>
  new Response(sitemapXml(SITE_URL), { headers: { "Content-Type": "application/xml" } });
