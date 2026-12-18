import { APP_URL, guides, type AgentSlug, type GuideSlug } from "../data";
import { localePath, type Locale } from "../i18n";

export const isGuide = (slug: string): slug is GuideSlug =>
  (guides as readonly string[]).includes(slug);

/** An agent's guide: the landing's own page when it has one, otherwise the app's. */
export const guideHref = (locale: Locale, slug: AgentSlug) =>
  isGuide(slug) ? localePath(locale, `/agents/${slug}`) : `${APP_URL}/agents/${slug}`;
