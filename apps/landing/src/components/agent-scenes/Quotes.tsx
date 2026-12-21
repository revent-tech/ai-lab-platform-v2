import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { Art } from "./Art.tsx";
import { thin, title, row, between, panel, fill, iconBox } from "./scene-styles.ts";

export function Quotes({ select }: Walkthrough) {
  const t = useTranslations("motion.procurement-officer");
  const [request, compare, order] = guideArt["procurement-officer"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={request}
        className={cn(panel, between, "top-[8%] py-[3cqw]")}
      >
        <span className={cn(row, title)}>
          <Art id={6} />
          {t("request")}
        </span>
        <span className={thin}>
          {t("budget")} <bdi>6,000</bdi> {t("unit")}
        </span>
      </StepLink>
      <StepLink
        select={select}
        index={compare}
        className="absolute inset-x-[7%] top-[28%] grid grid-cols-2 gap-[3cqw] rounded-[3cqw]"
      >
        {(["a", "b"] as const).map((k, i) => (
          <span
            key={k}
            {...cue("slide", 400 + i * 620, 850)}
            className={cn(sheet, "p-[3.5cqw]", !i && "border-(--color-brand-teal)")}
          >
            <span className={between}>
              <strong>{t(k)}</strong>
              <Icon name="pages" className={accent} />
            </span>
            <span className="my-[3cqw] block text-[4.25cqw] font-bold">
              <bdi>{i ? "5,900" : "5,600"}</bdi> <span className={thin}>{t("unit")}</span>
            </span>
            <span className="block h-[2cqw] rounded-full bg-(--border-default)">
              <span
                {...cue("grow", 1800 + i * 200, 1300)}
                className={cn(
                  fill,
                  i ? "w-[98.33%] bg-(--color-brand-blue)" : "w-[93.33%] bg-(--color-brand-teal)",
                )}
              />
            </span>
          </span>
        ))}
      </StepLink>
      <div {...cue("rise", 3500, 22)} className="absolute inset-x-[12%] top-[63%]">
        <StepLink select={select} index={order} className={cn(sheet, row, "p-[2.7cqw]")}>
          <span className={iconBox}>
            <Icon name="pages" />
          </span>
          <span>
            <strong className="block">{t("order")}</strong>
            <span className={thin}>{t("diff")}</span>
          </span>
          <Icon className="ms-auto" name="next" />
        </StepLink>
      </div>
    </>
  );
}
