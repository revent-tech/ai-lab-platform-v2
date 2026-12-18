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
  guides: Record<
    string,
    { description: string; faq: { items: { question: string; answer: string }[] } }
  >;
  faq: { items: Record<string, { question: string; answer: string }> };
  common: { logoAlt: string };
};

const messagesCache = new Map<Locale, Messages>();
const messagesFor = (locale: Locale) => {
  if (!messagesCache.has(locale)) {
    messagesCache.set(
      locale,
      JSON.parse(readFileSync(file(`./src/locales/${locale}.json`), "utf8")) as Messages,
    );
  }
  return messagesCache.get(locale)!;
};

/** A page's title and description in a locale. */
function pageMeta(page: string, locale: Locale) {
  const { meta, agents, guides } = messagesFor(locale);
  const slug = page.match(/^guide:(.+)$/)?.[1];
  if (!slug) return { title: meta[page]!.title, description: meta[page]!.description ?? "" };
  return {
    title: meta.guide!.title.replace("{name}", agents[slug]!.name),
    description: guides[slug]!.description,
  };
}

/** Message text without its inline tags, for structured data. */
const plain = (text: string) => text.replace(/<\/?\w+>/g, "");

/**
 * Structured data for a page: the organization and site on the home page, and for an agent
 * guide the product plus its questions. Search engines read it to show richer results.
 */
function structuredData(page: string, locale: Locale, path: string, description: string) {
  const url = SITE_URL + localePath(locale, path);
  const messages = messagesFor(locale);
  const org = { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "Revent", url: SITE_URL };
  const faqPage = (items: { question: string; answer: string }[]) => ({
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: plain(i.question),
      acceptedAnswer: { "@type": "Answer", text: plain(i.answer) },
    })),
  });
  if (page === "home") {
    return [
      {
        ...org,
        logo: `${SITE_URL}/media/revent-lab-logo.svg`,
        description,
      },
      {
        "@type": "WebSite",
        name: "Revent AI Lab",
        url,
        inLanguage: locale,
        publisher: { "@id": org["@id"] },
      },
      faqPage(Object.values(messages.faq.items)),
    ];
  }
  const slug = page.match(/^guide:(.+)$/)?.[1];
  if (!slug) return [];
  return [
    {
      "@type": "SoftwareApplication",
      name: messages.agents[slug]!.name,
      description,
      url,
      inLanguage: locale,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@id": org["@id"] },
    },
    faqPage(messages.guides[slug]!.faq.items),
  ];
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
      // A plain script, so it blocks first paint and the theme never flashes. It is a file, not
      // inline, so the Content-Security-Policy can allow scripts from this origin alone.
      const themeScript: HtmlTagDescriptor = {
        tag: "script",
        attrs: { src: "/theme-init.js" },
        injectTo: "head-prepend",
      };
      const link = (attrs: Record<string, string>): HtmlTagDescriptor => ({
        tag: "link",
        attrs,
        injectTo: "head",
      });
      const locale = html.match(/<html[^>]*\slang="([a-z]+)"/)?.[1] as Locale | undefined;
      if (!locale || !LOCALES.includes(locale)) {
        throw new Error(`${ctx.path}: <html lang> must be one of ${LOCALES.join(", ")}`);
      }
      // The 404 page is served at any unknown address, so it names no canonical URL and stays
      // out of search results.
      if (/(^|\/)404\.html$/.test(ctx.path)) {
        const { title, description } = pageMeta("notFound", locale);
        return [
          themeScript,
          { tag: "title", children: title, injectTo: "head" },
          { tag: "meta", attrs: { name: "description", content: description }, injectTo: "head" },
          { tag: "meta", attrs: { name: "robots", content: "noindex" }, injectTo: "head" },
          ...PRELOADED_FONTS[locale].map((href) =>
            link({ rel: "preload", as: "font", type: "font/woff2", href, crossorigin: "" }),
          ),
        ];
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
      const data = structuredData(page, locale, path, description);
      return [
        themeScript,
        { tag: "title", children: title, injectTo: "head" },
        {
          tag: "meta",
          attrs: { name: "description", content: description },
          injectTo: "head",
        },
        ...PRELOADED_FONTS[locale].map((href) =>
          link({ rel: "preload", as: "font", type: "font/woff2", href, crossorigin: "" }),
        ),
        ...(data.length
          ? [
              {
                tag: "script",
                attrs: { type: "application/ld+json" },
                // "<" is escaped so a message can never close the script element.
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@graph": data,
                }).replace(/</g, "\\u003c"),
                injectTo: "head",
              } satisfies HtmlTagDescriptor,
            ]
          : []),
        link({ rel: "canonical", href: SITE_URL + localePath(locale, path) }),
        ...LOCALES.map((l) =>
          link({ rel: "alternate", hreflang: l, href: SITE_URL + localePath(l, path) }),
        ),
        link({ rel: "alternate", hreflang: "x-default", href: SITE_URL + path }),
      ];
    },
  };
}

/**
 * Emits sitemap.xml and robots.txt into the build, from the same page list the build uses.
 * Each URL lists its other-language versions, as the pages' own hreflang links do.
 * robots.txt belongs to the whole host, which the app shares, so it keeps crawlers out of the
 * app's signed-in and API routes.
 */
function seoFiles(): Plugin {
  return {
    name: "landing-seo-files",
    apply: "build",
    generateBundle() {
      const urls = Object.values(PAGES).flatMap((path) =>
        LOCALES.map((locale) => {
          const alternates = LOCALES.map(
            (l) =>
              `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL + localePath(l, path)}"/>`,
          ).join("\n");
          return `  <url>\n    <loc>${SITE_URL + localePath(locale, path)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL + path}"/>\n  </url>`;
        }),
      );
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nDisallow: /app/\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pageHead(), seoFiles()],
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
        LOCALES.flatMap((l) => [
          ...Object.entries(PAGES).map(([page, path]) => [
            `${l}-${page.replace(":", "-")}`,
            file(htmlFile(localePath(l, path))),
          ]),
          [`${l}-not-found`, file(`./src${localePath(l, "/404.html")}`)],
        ]),
      ),
    },
  },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
