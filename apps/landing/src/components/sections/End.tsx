import { Button } from "@repo/ui/components/button";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { APP_URL, FOUNDER_CALL_URL } from "@/data";
import { buttonRow } from "@/lib/layout";

export function End() {
  const t = useTranslations("end");
  return (
    <section className="relative overflow-hidden bg-wash-soft py-[110px] text-center max-[780px]:py-[75px]">
      <img
        className="absolute top-[5%] -left-[10%] w-1/4 animate-float-slow"
        src="/media/1-320.webp"
        width="320"
        height="320"
        alt=""
      />
      <img
        className="absolute right-[-10%] bottom-[3%] w-1/4 animate-float-slow"
        src="/media/0-320.webp"
        width="320"
        height="320"
        alt=""
      />
      <h2 className="text-[min(5vw,78px)] max-[780px]:mx-auto max-[780px]:mb-0 max-[780px]:max-w-[72%] max-[780px]:text-[42px]">
        {t("title")}
      </h2>
      <div className={buttonRow}>
        <Button asChild>
          <a href={`${APP_URL}/signup`}>
            {t("getStarted")} <Icon name="right" />
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={FOUNDER_CALL_URL}>{t("talk")}</a>
        </Button>
      </div>
    </section>
  );
}
