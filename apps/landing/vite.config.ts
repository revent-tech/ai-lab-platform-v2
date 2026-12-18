import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Connect, type HtmlTagDescriptor, type Plugin } from "vite";
import { guides } from "./src/data.ts";

/** Public origin of the site, for canonical and hreflang links. */
const SITE_URL = "https://ailab.revent.store";

const LOCALES = ["en", "ar"] as const;
type Locale = (typeof LOCALES)[number];

/**
 * The site's pages and their paths. Each exists once per locale, as `<path>/index.html` for
 * English and `ar/<path>/index.html` for Arabic. A page's title is under `meta.<page>`; an
 * agent guide's comes from `meta.guide` with the agent's name, and its description from
 * `guides.<slug>.description`.
 */
const PAGES: Record<string, string> = {
  home: "/",
  pricing: "/pricing",
  privacy: "/privacy",
  terms: "/terms",
  security: "/security",
  ...Object.fromEntries(guides.map((slug) => [`guide:${slug}`, `/agents/${slug}`])),
};

type Messages = {
  meta: Record<string, { title: string; description?: string }>;
  agents: Record<string, { name: string }>;
  guides: Record<string, { description: string }>;
};

/** A page's title and description in a locale. */
function pageMeta(page: string, locale: Locale) {
  const { meta, agents, guides } = JSON.parse(
    readFileSync(file(`./src/locales/${locale}.json`), "utf8"),
  ) as Messages;
  const slug = page.match(/^guide:(.+)$/)?.[1];
  if (!slug) return { title: meta[page]!.title, description: meta[page]!.description ?? "" };
  return {
    title: meta.guide!.title.replace("{name}", agents[slug]!.name),
    description: guides[slug]!.description,
  };
}

/** The font files each language's first paint needs, preloaded so text does not wait on the CSS. */
const PRELOADED_FONTS: Record<Locale, string[]> = {
  en: [400, 500, 700].map((w) => `/fonts/roboto/roboto-latin-${w}-normal.woff2`),
  ar: [400, 500, 700].map(
    (w) => `/fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-arabic-${w}-normal.woff2`,
  ),
};

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/** URL of a page in a locale: English has no prefix, Arabic lives under /ar/. */
const localePath = (locale: Locale, path: string) =>
  locale === "en" ? path : path === "/" ? `/${locale}/` : `/${locale}${path}`;

/** The HTML file behind a URL path, such as ar/pricing/index.html for /ar/pricing. */
const htmlFile = (path: string) => `./src${path.replace(/\/?$/, "/")}index.html`;

/**
 * Fills in each page's head from its `<html lang>` and path: the localized title and
 * description, canonical and hreflang links, and the theme script that runs before first
 * paint. Each page's HTML file holds only its language, direction and entry script.
 */
function pageHead(): Plugin {
  const themeScript = readFileSync(file("./src/lib/theme-init.js"), "utf8");
  // Serve /pricing as well as /pricing/, as the production server will.
  const pagesWithoutSlash: Connect.NextHandleFunction = (req, _res, next) => {
    const [path, query] = (req.url ?? "").split(/(?=\?)/);
    if (path && !path.endsWith("/") && !path.includes(".") && existsSync(file(htmlFile(path)))) {
      req.url = `${path}/${query ?? ""}`;
    }
    next();
  };
  return {
    name: "landing-page-head",
    configureServer: (server) => void server.middlewares.use(pagesWithoutSlash),
    configurePreviewServer: (server) => void server.middlewares.use(pagesWithoutSlash),
    transformIndexHtml(html, ctx) {
      const locale = html.match(/<html[^>]*\slang="([a-z]+)"/)?.[1] as Locale | undefined;
      if (!locale || !LOCALES.includes(locale)) {
        throw new Error(`${ctx.path}: <html lang> must be one of ${LOCALES.join(", ")}`);
      }
      // The page's path without its locale prefix, such as "/pricing" for ar/pricing/index.html.
      const path =
        ctx.path
          .replace(/index\.html$/, "")
          .replace(/^\/ar\//, "/")
          .replace(/(.)\/$/, "$1") || "/";
      const page = Object.keys(PAGES).find((p) => PAGES[p] === path);
      if (!page) throw new Error(`${ctx.path}: add the page to PAGES in vite.config.ts`);
      const { title, description } = pageMeta(page, locale);
      const link = (attrs: Record<string, string>): HtmlTagDescriptor => ({
        tag: "link",
        attrs,
        injectTo: "head",
      });
      return [
        { tag: "script", children: themeScript, injectTo: "head-prepend" },
        { tag: "title", children: title, injectTo: "head" },
        {
          tag: "meta",
          attrs: { name: "description", content: description },
          injectTo: "head",
        },
        ...PRELOADED_FONTS[locale].map((href) =>
          link({ rel: "preload", as: "font", type: "font/woff2", href, crossorigin: "" }),
        ),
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
  // The pages' HTML files live in src/, so URLs mirror their paths under it.
  root: file("./src"),
  publicDir: file("./public"),
  build: {
    outDir: file("./dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        LOCALES.flatMap((l) =>
          Object.entries(PAGES).map(([page, path]) => [
            `${l}-${page.replace(":", "-")}`,
            file(htmlFile(localePath(l, path))),
          ]),
        ),
      ),
    },
  },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
