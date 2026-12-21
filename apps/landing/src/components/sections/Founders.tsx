import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { caption } from "@/components/sections/shared.tsx";
import { FOUNDER_CALL_URL } from "@/data";
import { wrap } from "@/lib/layout";

const founders = [
  { src: "dhananjay", key: "dhananjay" },
  { src: "baldeep", key: "baldeep" },
] as const;

export function Founders() {
  const t = useTranslations("founders");
  return (
    <section className="bg-wash py-[88px] max-[520px]:py-14">
      <div
        className={cn(
          wrap,
          "grid grid-cols-[1fr_1.2fr] items-center gap-[7%] max-[950px]:grid-cols-2 max-[950px]:gap-[4%] max-[780px]:grid-cols-1 max-[780px]:gap-9",
        )}
      >
        <div>
          <Badge variant="eyebrow">{t("eyebrow")}</Badge>
          <h2 className="mb-[22px]">{t("title")}</h2>
          <p>{t("body")}</p>
          <Button asChild className="mt-7 w-fit">
            <a href={FOUNDER_CALL_URL}>
              {t("book")} <Icon name="up" />
            </a>
          </Button>
        </div>
        <div className="flex items-center justify-center gap-[7%] text-center font-medium max-[520px]:gap-3 max-[520px]:text-sm">
          {founders.map((p) => (
            <div key={p.src} className="reveal max-[520px]:flex-1">
              <img
                className="mx-auto mb-[15px] block aspect-square w-[clamp(110px,14vw,185px)] rounded-full object-cover max-[520px]:w-[min(32vw,140px)]"
                src={`/media/${p.src}.jpg`}
                width="400"
                height="400"
                alt=""
              />
              {t(`people.${p.key}`)}
              <small className={caption}>{t("role")}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
