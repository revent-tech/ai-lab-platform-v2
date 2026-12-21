import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { formatDate, localePath } from "@/i18n";
import type { TeaserRelease } from "@/lib/changelog";
import { anchor, block, textLink, wrap } from "@/lib/layout";

/** The newest releases on the home page; the full list is on /changelog. */
export function Updates({ releases }: { releases: TeaserRelease[] }) {
  const t = useTranslations("updates");
  const locale = useLocale();
  return (
    <section id="updates" className={cn(wrap, block, anchor)}>
      <Badge variant="eyebrow">{t("eyebrow")}</Badge>
      <h2>{t("title")}</h2>
      {releases.map((r) => (
        <a
          className="flex items-center gap-[5%] border-t border-border py-8 transition-colors duration-[250ms] hover:bg-muted max-[780px]:relative max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-3 max-[780px]:px-0 max-[780px]:py-[25px]"
          key={r.week}
          href={`${localePath(locale, "/changelog")}#${r.week}`}
        >
          <time className="min-w-[120px] text-muted-foreground" dateTime={r.date}>
            {formatDate(locale, r.date)}
          </time>
          <div className="max-w-[780px]">
            <h3>{r.title}</h3>
            <p className="mt-2 text-base">{r.summary}</p>
          </div>
          <Icon
            name="up"
            className="ms-auto shrink-0 max-[780px]:absolute max-[780px]:end-[5px] max-[780px]:top-[26px]"
          />
        </a>
      ))}
      <a className={textLink} href={localePath(locale, "/changelog")}>
        {t("viewAll")} <Icon name="right" />
      </a>
    </section>
  );
}
