import type en from "../locales/en.json";

/**
 * The page's language comes from its path: English at /, Arabic at /ar/. Each path is its own
 * HTML file with `lang` and `dir` already set. Switching language also saves the choice for
 * the app (see saveLocaleCookie).
 */
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export type Messages = typeof en;

/** Load just the requested language, including its agent walkthroughs. */
export async function loadMessages(locale: Locale): Promise<Messages> {
  const bundle =
    locale === "ar" ? await import("../locales/ar.json") : await import("../locales/en.json");
  return bundle.default;
}

declare module "use-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}

/** The locale of the page being shown, read from `<html lang>`. */
export const pageLocale: Locale =
  typeof document !== "undefined" && document.documentElement.lang === "ar" ? "ar" : "en";

export const direction = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** Path of a landing page in a locale: English has no prefix, Arabic lives under /ar/. */
export const localePath = (locale: Locale, path = "/") =>
  locale === "en" ? path : `/${locale}${path}`;

/** The same page in another locale, keeping the section hash. */
export function switchPath(
  to: Locale,
  pathname = location.pathname,
  hash = typeof location === "undefined" ? "" : location.hash,
) {
  const path = pathname.replace(/^\/ar(?=\/|$)/, "").replace(/(.)\/$/, "$1") || "/";
  return localePath(to, path) + hash;
}

/**
 * Saves a language choice in the `locale` cookie the Revent AI Lab app reads, with the app's
 * own settings (see its src/i18n/locales.ts), so /login and /app open in the same language.
 * The landing itself still follows its path. The cookie is host-only, like the app's, so the
 * two share it when they are served from the same host.
 */
export function saveLocaleCookie(locale: Locale) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `locale=${locale}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax${secure}`;
}

/**
 * Dates and numbers use Western digits in both languages, as the app does
 * (`-u-nu-latn` stops Arabic from switching to Arabic-Indic digits).
 */
export const formatDate = (locale: Locale, iso: string) =>
  new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
