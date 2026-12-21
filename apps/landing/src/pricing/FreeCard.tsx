import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { APP_URL } from "@/data";
import { Amount } from "@/pricing/Amount.tsx";
import { art, card, features, planButton, planName, tick } from "@/pricing/plan-styles.ts";
import { freeAgents, usd } from "@/pricing.ts";

export function FreeCard() {
  const t = useTranslations("pricing");
  return (
    <article className={cn(card, "[--hue:var(--color-brand-blue)]")}>
      <img className={art} src="/media/3-160.webp" width="160" height="160" alt="" />
      <h2 className={planName}>{t("free.name")}</h2>
      <p className="text-base">{t("free.tagline")}</p>
      <Amount price={usd(0)} />
      <p className="mt-[7px] text-sm max-[1100px]:text-[13px]">{t("free.charge")}</p>
      <Button asChild variant="outline" className={planButton}>
        <a href={`${APP_URL}/signup`}>
          {t("free.cta")} <Icon name="right" />
        </a>
      </Button>
      <ul className={features}>
        <li>
          <Icon name="check" className={tick} />
          {t("free.features.agents", { count: String(freeAgents.length) })}
        </li>
        <li>
          <Icon name="check" className={tick} />
          {t("free.features.noCard")}
        </li>
        <li>
          <Icon name="check" className={tick} />
          {t("free.features.encrypted")}
        </li>
      </ul>
    </article>
  );
}
