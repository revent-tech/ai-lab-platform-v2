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

/**
 * Cloudflare Turnstile site key, the same one the app uses (its NEXT_PUBLIC_TURNSTILE_SITE_KEY).
 * Optional: unset, the forms render no widget and send no token, which only works against an app
 * that has no Turnstile secret (local development).
 */
export const TURNSTILE_SITE_KEY: string | undefined =
  import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || undefined;
