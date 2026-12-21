import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { agents, APP_URL } from "@/data";
import { Amount } from "@/pricing/Amount.tsx";
import {
  art,
  card,
  dealPill,
  features,
  planButton,
  planName,
  tick,
} from "@/pricing/plan-styles.ts";
import { useAgentNames } from "@/pricing/use-agent-names.ts";
import { proAgents, usd, yearlyDeal, type Interval, type PaidPlan } from "@/pricing.ts";

export function PaidCard({ plan, interval }: { plan: PaidPlan; interval: Interval }) {
  const t = useTranslations("pricing");
  const { list } = useAgentNames();
  const deal = yearlyDeal(plan);
  const yearly = interval === "year";
  const next = encodeURIComponent(`/app/billing?interval=${interval}`);
  const pro = plan.tier === "pro";
  const items = pro
    ? [
        t("pro.features.free"),
        t("pro.features.full", { count: String(agents.length) }),
        list(proAgents),
      ]
    : [
        t("max.features.pro"),
        t("max.features.learning"),
        t("max.features.scheduled"),
        t("max.features.experts"),
      ];
  return (
    <article
      className={cn(
        card,
        pro
          ? "border-(--color-brand-purple) shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-brand-purple)_11%,transparent),0_14px_40px_color-mix(in_srgb,var(--color-brand-purple)_10%,transparent)] [--hue:var(--color-brand-purple)]"
          : "[--hue:var(--color-accent-amber)]",
      )}
    >
      <img
        className={cn(art, pro ? "[animation-delay:-2s]" : "[animation-delay:-4s]")}
        src={`/media/${plan.art}-160.webp`}
        width="160"
        height="160"
        alt=""
      />
      <h2 className={planName}>{t(`${plan.tier}.name`)}</h2>
      <p className="text-base">{t("seats", { count: String(plan.seats) })}</p>
      <Amount price={usd(yearly ? deal.perMonth : plan.monthly)}>
        {yearly && (
          <>
            <del className="ms-2.5 me-1.5 text-muted-foreground max-[1100px]:mx-[3px]">
              {usd(plan.monthly)}
            </del>
            <small className={cn(dealPill, "self-center")}>
              {t("savePercent", { percent: String(deal.percent) })}
            </small>
          </>
        )}
      </Amount>
      <p className="mt-[7px] text-sm max-[1100px]:text-[13px]">
        {yearly
          ? t("billedYearly", { total: usd(plan.yearly), saving: usd(deal.saving) })
          : t("billedMonthly")}
      </p>
      <Button asChild variant={pro ? "default" : "outline"} className={planButton}>
        <a href={`${APP_URL}/signup?next=${next}`}>
          {t("ctaTrial", { days: String(plan.trialDays) })} <Icon name="right" />
        </a>
      </Button>
      <ul className={features}>
        {items.map((text) => (
          <li key={text}>
            <Icon name="check" className={tick} />
            {text}
          </li>
        ))}
      </ul>
    </article>
  );
}
