/**
 * Deployment-specific URLs, set per environment (local, staging, production) in the environment
 * or in apps/landing/.env. Vite inlines `PUBLIC_*` values at build time, so each environment needs
 * its own build. Values are trimmed of trailing slashes.
 */
const required = (name: string, value: string | undefined) => {
  if (!value) throw new Error(`Set ${name}. Locally, copy apps/landing/.env.example to .env.`);
  return value.replace(/\/+$/, "");
};

/** Origin of the product app, such as https://ailab.revent.store (sign-in, sign-up, API links). */
export const APP_URL = required("PUBLIC_APP_URL", import.meta.env.PUBLIC_APP_URL);

/** Origin of this site, used for canonical links, the sitemap and robots.txt. */
export const SITE_URL = required("PUBLIC_SITE_URL", import.meta.env.PUBLIC_SITE_URL);

/** Set `PUBLIC_NOINDEX=true` on staging: pages get a noindex tag and robots.txt disallows all. */
export const NOINDEX = import.meta.env.PUBLIC_NOINDEX === "true";
