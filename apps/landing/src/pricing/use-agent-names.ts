import { useLocale, useTranslations } from "use-intl";
import { agents, type AgentSlug } from "@/data";

/** Agent names in the page's language, in its alphabetical order. */
export function useAgentNames() {
  const t = useTranslations("agents");
  const locale = useLocale();
  const name = (slug: AgentSlug) => t(`${slug}.name`);
  const sorted = agents
    .map((a) => ({ slug: a.slug, name: name(a.slug) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  const list = (slugs: AgentSlug[]) =>
    new Intl.ListFormat(locale, { type: "conjunction" }).format(slugs.map(name));
  return { sorted, list };
}
