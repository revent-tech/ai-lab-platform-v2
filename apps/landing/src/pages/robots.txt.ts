import { robotsTxt } from "../lib/robots.ts";
import { NOINDEX, SITE_URL } from "../lib/site.ts";

export const GET = () =>
  new Response(robotsTxt({ siteUrl: SITE_URL, noindex: NOINDEX }), {
    headers: { "Content-Type": "text/plain" },
  });
