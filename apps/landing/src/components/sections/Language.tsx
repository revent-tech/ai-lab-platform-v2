import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { br } from "@/components/sections/shared.tsx";
import { localePath } from "@/i18n";
import { block, textLink, wrap } from "@/lib/layout";

export function Language() {
  const t = useTranslations("language");
  const locale = useLocale();
  const tAgents = useTranslations("agents");
  return (
    <section
      className={cn(
        wrap,
        block,
        "grid grid-cols-[1fr_1.15fr] items-center gap-[9%] border-t border-border max-[950px]:gap-[5%] max-[780px]:grid-cols-1 max-[780px]:gap-8",
      )}
    >
      <div className="relative grid min-h-[490px] place-items-center content-center gap-6 rounded-[30px] bg-secondary p-[8%] max-[780px]:min-h-[400px]">
        <div className="flex items-center justify-center gap-3 text-[21px] font-medium">
          <img src="/media/3-160.webp" width="58" height="58" alt="" />
          {tAgents("customer-copilot.name")}
        </div>
        {/*
          A sample conversation, the same in both page languages: an English question and an
          Arabic reply. Each bubble follows the page direction; only its text sets its own.
        */}
        <p className="justify-self-start rounded-[22px] rounded-es-[4px] bg-popover px-[18px] py-3.5 text-foreground dark:border dark:border-(--border-default)">
          <span className="block" lang="en" dir="ltr">
            When will my order arrive?
          </span>
        </p>
        <p className="justify-self-end rounded-[22px] rounded-ee-[4px] bg-(--color-navy-850) px-[18px] py-3.5 font-(family-name:--font-arabic) leading-[1.7] tracking-normal text-white dark:bg-(--color-brand-indigo)">
          <span className="block" lang="ar" dir="rtl">
            سيصل طلبك غدًا قبل الساعة الخامسة مساءً.
          </span>
        </p>
        <small className="flex items-center justify-center gap-2">
          <Icon name="check" /> {t("ready")}
        </small>
      </div>
      <div>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h2>{t.rich("title", { br })}</h2>
        <p>{t("body")}</p>
        <a className={textLink} href={`${localePath(locale, "/")}#agents`}>
          {t("link")} <Icon name="right" />
        </a>
      </div>
    </section>
  );
}
