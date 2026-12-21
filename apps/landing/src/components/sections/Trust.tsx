import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { br } from "@/components/sections/shared.tsx";
import type { IconName } from "@/data";
import { localePath } from "@/i18n";
import { block, textLink, wrap } from "@/lib/layout";

const trustCards = [
  { icon: "sales", key: "numbers" },
  { icon: "check", key: "approval" },
  { icon: "exec", key: "privacy" },
  { icon: "support", key: "region" },
  { icon: "hr", key: "access" },
  { icon: "search", key: "sources" },
] as const satisfies readonly { icon: IconName; key: string }[];

export function Trust() {
  const t = useTranslations("trust");
  const locale = useLocale();
  return (
    <section className="bg-night text-white">
      <div className={cn(wrap, block)}>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h2 className="mb-[22px]">{t.rich("title", { br })}</h2>
        <div className="my-14 grid grid-cols-3 gap-x-[5%] gap-y-12 max-[950px]:grid-cols-2 max-[520px]:my-8 max-[520px]:grid-cols-1 max-[520px]:gap-[22px]">
          {trustCards.map((c) => (
            <article
              key={c.key}
              className="reveal border-t border-night-line pt-7 max-[520px]:pt-5"
            >
              <Icon
                name={c.icon}
                className="mb-5 text-2xl text-sky max-[520px]:float-start max-[520px]:mt-[3px] max-[520px]:me-3 max-[520px]:mb-0 max-[520px]:text-[19px]"
              />
              <h3 className="max-[520px]:text-[21px]">{t(`cards.${c.key}.title`)}</h3>
              <p className="mt-2 text-base text-on-night max-[520px]:clear-both">
                {t(`cards.${c.key}.text`)}
              </p>
            </article>
          ))}
        </div>
        <a className={cn(textLink, "hover:text-sky")} href={localePath(locale, "/security")}>
          {t("link")} <Icon name="up" />
        </a>
      </div>
    </section>
  );
}
