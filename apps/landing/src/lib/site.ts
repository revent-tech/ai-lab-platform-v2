import ar from "@/locales/ar.json";
import en from "@/locales/en.json";
import { guides } from "@/data.ts";

import { NOINDEX, SITE_URL } from "./env.ts";

export { SITE_URL, NOINDEX };
export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const messagesFor = (locale: Locale) => (locale === "ar" ? ar : en);

/** URL of a page in a locale: English has no prefix, Arabic lives under /ar/. */
export const localePath = (locale: Locale, path: string) =>
  locale === "en" ? path : path === "/" ? `/${locale}/` : `/${locale}${path}`;

/** The site's pages and their paths (without a locale prefix). */
export const PAGES: Record<string, string> = {
  home: "/",
  explore: "/explore",
  pricing: "/pricing",
  privacy: "/privacy",
  terms: "/terms",
  security: "/security",
  partners: "/partners",
  customAgents: "/custom-agents",
  changelog: "/changelog",
  ...Object.fromEntries(guides.map((slug) => [`guide:${slug}`, `/agents/${slug}`])),
};

/** Only the namespaces an island reads, so the page does not carry the whole dictionary. */
export function pick(locale: Locale, ...keys: string[]) {
  const all = messagesFor(locale) as unknown as Record<string, unknown>;
  return Object.fromEntries(keys.map((k) => [k, all[k]]));
}

/** Message text without its inline tags, for structured data. */
const plain = (text: string) => text.replace(/<\/?\w+>/g, "");

export function pageMeta(page: string, locale: Locale) {
  const { meta, agents, guides: g } = messagesFor(locale) as any;
  const slug = page.match(/^guide:(.+)$/)?.[1];
  if (!slug)
    return {
      title: meta[page].title as string,
      description: (meta[page].description ?? "") as string,
    };
  return {
    title: (meta.guide.title as string).replace("{name}", agents[slug].name),
    description: g[slug].description as string,
  };
}

export function structuredData(page: string, locale: Locale, path: string, description: string) {
  const url = SITE_URL + localePath(locale, path);
  const messages = messagesFor(locale) as any;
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
      { ...org, logo: `${SITE_URL}/media/revent-lab-logo.svg`, description },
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
      name: messages.agents[slug].name,
      description,
      url,
      inLanguage: locale,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@id": org["@id"] },
    },
    faqPage(messages.guides[slug].faq.items),
  ];
}

export const PRELOADED_FONTS: Record<Locale, string[]> = {
  en: ["/fonts/dm-sans/dm-sans-variable.woff2", "/fonts/manrope/manrope-variable.woff2"],
  ar: [400, 500, 600, 700].map(
    (w) => `/fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-arabic-${w}-normal.woff2`,
  ),
};
