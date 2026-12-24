import { useLocale, useTranslations } from "use-intl";
import { Button } from "@repo/ui/components/button";
import { APP_URL, type AgentSlug } from "@/data.ts";
import { localePath } from "@/i18n";
import { pricingAvailable, proAgents } from "@/pricing.ts";

/**
 * A free agent opens through the app's /launch/<slug>, which sends a new visitor to sign up first
 * and installs the agent. That address only accepts free agents, so a Pro one goes to the plans.
 */
export function AgentPlanAction({ slug, name }: { slug: AgentSlug; name: string }) {
  const t = useTranslations("explore");
  const locale = useLocale();
  if (!pricingAvailable) return null;
  const pro = proAgents.includes(slug);
  const label = t(pro ? "seePlans" : "tryFree");
  return (
    <Button
      asChild
      size="sm"
      variant={pro ? "outline" : "default"}
      className="relative z-[1] text-[15px] max-[560px]:h-[42px]"
    >
      <a
        href={pro ? localePath(locale, "/pricing") : `${APP_URL}/launch/${slug}`}
        aria-label={`${label}: ${name}`}
      >
        {label}
      </a>
    </Button>
  );
}
