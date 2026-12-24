import { useTranslations } from "use-intl";
import type { AgentSlug } from "@/data.ts";
import { pricingAvailable, proAgents } from "@/pricing.ts";

/** The plan an agent opens on. Nothing when the app's plans could not be read. */
export function PlanPill({ slug }: { slug: AgentSlug }) {
  const t = useTranslations("explore.plans");
  if (!pricingAvailable) return null;
  return (
    <span className="absolute end-3 top-3 rounded-full bg-popover px-3 py-1 text-xs font-semibold text-foreground">
      {t(proAgents.includes(slug) ? "pro" : "free")}
    </span>
  );
}
