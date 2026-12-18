import { guides, type AgentSlug, type GuideSlug } from "../data";
import { localePath, type Locale } from "../i18n";

export const isGuide = (slug: string): slug is GuideSlug =>
  (guides as readonly string[]).includes(slug);

export const guideHref = (locale: Locale, slug: AgentSlug) => localePath(locale, `/agents/${slug}`);
