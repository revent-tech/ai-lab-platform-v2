import { Button } from "@repo/ui/components/button";
import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { cn } from "@repo/ui/lib/utils";
import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { FOUNDER_CALL_URL } from "@/data";
import { gradientText, wrap } from "@/lib/layout";
import { Compare } from "@/pricing/Compare.tsx";
import { FreeCard } from "@/pricing/FreeCard.tsx";
import { PaidCard } from "@/pricing/PaidCard.tsx";
import { dealPill, planName } from "@/pricing/plan-styles.ts";
import { PricingFaq } from "@/pricing/PricingFaq.tsx";
import { PricingUnavailable } from "@/pricing/PricingUnavailable.tsx";
import {
  defaultInterval,
  paidPlans,
  pricingAvailable,
  usd,
  yearlyDeal,
  type Interval,
} from "@/pricing.ts";

/** `?billing=monthly` or `?billing=yearly` picks the view, as on the app's page. */
function readInterval(): Interval {
  const billing = new URLSearchParams(location.search).get("billing");
  return billing === "monthly" ? "month" : billing === "yearly" ? "year" : defaultInterval;
}

const subscribeNothing = () => () => {};

export function PricingContent() {
  const t = useTranslations("pricing");
  // The pre-rendered page shows the default view; a `?billing=` link switches it on load, and
  // the visitor's own choice wins from then on.
  const fromUrl = useSyncExternalStore(subscribeNothing, readInterval, () => defaultInterval);
  const [chosen, setChosen] = useState<Interval | null>(null);
  const interval = chosen ?? fromUrl;
  const [status, setStatus] = useState("");
  const bestSaving = Math.max(...paidPlans.map((p) => yearlyDeal(p).percent));

  function choose(next: Interval) {
    setChosen(next);
    // Screen readers hear the new prices, since the cards change in place.
    setStatus(
      [
        t(next === "year" ? "status.yearly" : "status.monthly"),
        ...paidPlans.map((plan) =>
          next === "year"
            ? t("status.planYearly", {
                tier: t(`${plan.tier}.name`),
                price: usd(yearlyDeal(plan).perMonth),
                total: usd(plan.yearly),
              })
            : t("status.plan", { tier: t(`${plan.tier}.name`), price: usd(plan.monthly) }),
        ),
      ].join(". "),
    );
    const url = new URL(location.href);
    url.searchParams.set("billing", next === "year" ? "yearly" : "monthly");
    history.replaceState(null, "", url);
  }

  return (
    <>
      <main className="relative isolate">
        {/* Dot grid behind the intro and the plans, fading out at both ends. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(var(--text-muted)_.8px,transparent_1px)] bg-size-[18px_18px] bg-center opacity-[.26] mask-[linear-gradient(transparent,black_52%,transparent)]"
        />
        <section className="px-[5%] pt-[67px] pb-[44px] text-center max-[900px]:px-[4%] max-[900px]:pt-12 max-[900px]:pb-8">
          <h1 className="m-0 mb-[19px] text-[clamp(50px,5.3vw,84px)] leading-[1.14] tracking-[-0.035em] max-[900px]:text-[clamp(40px,7.8vw,57px)] max-[540px]:text-[11vw]">
            {t.rich("title", {
              em: (chunks) => (
                <em className={cn(gradientText, "whitespace-nowrap max-[900px]:block")}>
                  {chunks}
                </em>
              ),
            })}
          </h1>
          <p className="text-[clamp(17px,1.35vw,21px)] max-[540px]:mx-auto max-[540px]:max-w-[350px] max-[540px]:text-base">
            {t("subtitle")}
          </p>
          {pricingAvailable && (
            <>
              <ToggleGroup
                variant="segmented"
                className="mt-[31px]"
                aria-label={t("interval.label")}
                value={interval}
                onValueChange={(v) => v && choose(v as typeof interval)}
              >
                {(["month", "year"] as const).map((value) => (
                  <ToggleGroupItem key={value} value={value}>
                    {t(value === "month" ? "interval.monthly" : "interval.yearly")}
                    {value === "year" && (
                      <span
                        className={cn(dealPill, "max-[540px]:px-[7px] max-[540px]:text-[11px]")}
                      >
                        {t("interval.saveUpTo", { percent: String(bestSaving) })}
                      </span>
                    )}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <div className="sr-only" role="status">
                {status}
              </div>
            </>
          )}
        </section>

        {pricingAvailable ? (
          <section
            aria-label={t("plansLabel")}
            className={cn(
              wrap,
              "grid grid-cols-3 gap-5 max-[1100px]:w-[94%] max-[1100px]:gap-3.5 max-[900px]:w-[90%] max-[900px]:max-w-[560px] max-[900px]:grid-cols-1 max-[900px]:gap-6",
            )}
          >
            <FreeCard />
            {paidPlans.map((plan) => (
              <PaidCard key={plan.tier} plan={plan} interval={interval} />
            ))}
          </section>
        ) : (
          <PricingUnavailable />
        )}

        <section
          className={cn(
            wrap,
            "mt-6 flex items-center gap-7 rounded-[26px] bg-(--surface-elevated) bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-brand-teal)_9%,transparent),color-mix(in_srgb,var(--color-brand-purple)_10%,transparent))] px-[38px] py-8 dark:bg-(--surface-card) max-[900px]:max-w-[560px] max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-[18px] max-[900px]:p-7 max-[540px]:p-[23px]",
          )}
        >
          <img className="w-[82px]" src="/media/1-160.webp" width="160" height="160" alt="" />
          <div>
            <h2 className={cn(planName, "text-[25px]")}>{t("enterprise.name")}</h2>
            <p className="max-w-[630px] text-base">{t("enterprise.body")}</p>
          </div>
          <Button asChild className="ms-auto max-[900px]:m-0 max-[900px]:w-full">
            <a href={FOUNDER_CALL_URL}>
              {t("enterprise.cta")} <Icon name="up" />
            </a>
          </Button>
        </section>

        {pricingAvailable && (
          <>
            <p
              className={cn(
                wrap,
                "mt-[26px] max-w-[760px] text-center text-sm max-[900px]:max-w-[540px]",
              )}
            >
              {t("note")}
            </p>

            <Compare />
            <PricingFaq />
          </>
        )}
      </main>
    </>
  );
}
