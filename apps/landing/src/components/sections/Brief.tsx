import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { buttonRow, wrap } from "@/lib/layout";

export function Brief() {
  const t = useTranslations("brief");
  return (
    <section
      className={cn(
        wrap,
        "flex items-center justify-between gap-6 rounded-[26px] bg-secondary p-11 dark:border dark:border-border dark:bg-popover max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-3 max-[780px]:p-[25px] max-[520px]:p-5",
      )}
      id="brief"
    >
      <div>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h3>{t("title")}</h3>
        <p className="mt-2 text-base">{t("body")}</p>
      </div>
      <div
        className={cn(
          buttonRow,
          "mt-0 flex-wrap max-[950px]:flex-col max-[780px]:flex-row max-[780px]:justify-start",
        )}
      >
        <Button asChild variant="outline" className="max-[560px]:px-3">
          <a download="Revent-EN.pdf" href="/media/revent-ai-lab-one-pager-en.pdf" hrefLang="en">
            {t("english")}
          </a>
        </Button>
        <Button asChild variant="outline" className="max-[560px]:px-3">
          <a download="Revent-AR.pdf" href="/media/revent-ai-lab-one-pager-ar.pdf" hrefLang="ar">
            {t("arabic")}
          </a>
        </Button>
      </div>
    </section>
  );
}
