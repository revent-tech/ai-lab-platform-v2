import type { CSSProperties } from "react";
import { useLocale, useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { Icon } from "@/components/Icon.tsx";
import { localePath } from "@/i18n";
import { art, body, card, cardActions, cardLink, panel } from "./card-styles.ts";

/** Closes the grid: a way on for a visitor whose job no listed agent does. */
export function CustomAgentCard() {
  const t = useTranslations("explore.custom");
  const locale = useLocale();
  return (
    <article
      className={cn(card, "bg-wash-soft @min-[560px]:flex-row @min-[560px]:items-center")}
      style={{ "--tone": "var(--color-brand-purple)" } as CSSProperties}
    >
      <div className={cn(panel, "bg-transparent dark:bg-none @min-[560px]:w-[36%]")}>
        <img
          className={art}
          draggable="false"
          loading="lazy"
          src="/media/1-320.webp"
          width="320"
          height="320"
          alt=""
        />
      </div>
      <div className={cn(body, "@min-[560px]:grow-0 @min-[560px]:py-[22px]")}>
        <span className="text-[13px] font-medium text-muted-foreground">{t("eyebrow")}</span>
        <h3 className="mt-1.5">{t("title")}</h3>
        <p className="mt-1 text-base">{t("body")}</p>
        <div className={cardActions}>
          <a className={cardLink} href={localePath(locale, "/custom-agents")}>
            {t("cta")} <Icon name="next" className="size-[1em]" />
          </a>
        </div>
      </div>
    </article>
  );
}
