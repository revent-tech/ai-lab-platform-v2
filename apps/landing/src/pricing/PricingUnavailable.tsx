import { Button } from "@repo/ui/components/button";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { APP_URL } from "@/data";
import { wrap } from "@/lib/layout";
import { cn } from "@repo/ui/lib/utils";

/** Shown in place of the plans when the site was built without the app's pricing. */
export function PricingUnavailable() {
  const t = useTranslations("pricing");
  return (
    <section
      className={cn(
        wrap,
        "max-w-[640px] rounded-[26px] border border-border bg-(--surface-card) px-6 py-10 text-center",
      )}
    >
      <h2 className="text-[25px]">{t("unavailable.title")}</h2>
      <p className="mt-3 text-base">{t("unavailable.body")}</p>
      <Button asChild className="mt-6">
        <a href={`${APP_URL}/signup`}>
          {t("free.cta")} <Icon name="right" />
        </a>
      </Button>
    </section>
  );
}
