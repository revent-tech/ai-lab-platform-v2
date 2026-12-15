import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";

/** Public origin of the site, for canonical and hreflang links. */
const SITE_URL = "https://ailab.revent.store";

const LOCALES = ["en", "ar"] as const;
type Locale = (typeof LOCALES)[number];

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/** URL of a page in a locale: English has no prefix, Arabic lives under /ar/. */
const localePath = (locale: Locale, path: string) => (locale === "en" ? path : `/${locale}${path}`);

/**
 * Fills in each page's head from its `<html lang>`: the localized title and description,
 * canonical and hreflang links, and the theme script that runs before first paint.
 * Each page's HTML file holds only its language and direction.
 */
function pageHead(): Plugin {
  const themeScript = readFileSync(file("./src/lib/theme-init.js"), "utf8");
  return {
    name: "landing-page-head",
    transformIndexHtml(html, ctx) {
      const locale = html.match(/<html[^>]*\slang="([a-z]+)"/)?.[1] as Locale | undefined;
      if (!locale || !LOCALES.includes(locale)) {
        throw new Error(`${ctx.path}: <html lang> must be one of ${LOCALES.join(", ")}`);
      }
      const { meta } = JSON.parse(readFileSync(file(`./locales/${locale}.json`), "utf8")) as {
        meta: { title: string; description: string };
      };
      // The page's path without its locale prefix, such as "/" for both /index.html and /ar/index.html.
      const path = ctx.path.replace(/index\.html$/, "").replace(/^\/ar\//, "/");
      const link = (attrs: Record<string, string>): HtmlTagDescriptor => ({
        tag: "link",
        attrs,
        injectTo: "head",
      });
      return [
        { tag: "script", children: themeScript, injectTo: "head-prepend" },
        { tag: "title", children: meta.title, injectTo: "head" },
        {
          tag: "meta",
          attrs: { name: "description", content: meta.description },
          injectTo: "head",
        },
        link({ rel: "canonical", href: SITE_URL + localePath(locale, path) }),
        ...LOCALES.map((l) =>
          link({ rel: "alternate", hreflang: l, href: SITE_URL + localePath(l, path) }),
        ),
        link({ rel: "alternate", hreflang: "x-default", href: SITE_URL + path }),
      ];
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pageHead()],
  // A multi-page site: each page and language is its own HTML file, and unknown paths 404.
  appType: "mpa",
  build: {
    rollupOptions: {
      input: {
        en: file("./index.html"),
        ar: file("./ar/index.html"),
      },
    },
  },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
