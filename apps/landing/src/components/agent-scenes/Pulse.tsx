import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, soft, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { title, row, iconBox } from "./scene-styles.ts";

export function Pulse({ select }: Walkthrough) {
  const t = useTranslations("motion.business-pulse");
  const [files, brief, plan] = guideArt["business-pulse"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={files}
        className={cn(sheet, "absolute start-[6%] top-[9%] w-[76%] overflow-hidden")}
      >
        <span className={cn(row, "p-[3cqw]")}>
          <img alt="" src="/media/tools/drive.svg" className="size-[5cqw]" />
          <strong className={title}>{t("sheet")}</strong>
        </span>
        {(["month", "last", "now"] as const).map((k, i) => (
          <span
            className={cn("grid grid-cols-2 border-t border-(--border-default)", i === 0 && soft)}
            key={k}
          >
            <span className="px-[3cqw] py-[2cqw]">{t(k)}</span>
            <span
              {...cue("slide", i * 420)}
              className={cn(
                "border-s border-(--border-default) px-[3cqw] py-[2cqw] font-medium",
                i === 2 && "bg-secondary ring-2 ring-inset ring-(--color-brand-teal)",
              )}
            >
              {i === 0 ? t("orders") : i === 1 ? "480" : "420"}
            </span>
          </span>
        ))}
      </StepLink>
      <div {...cue("pop", 1950)} className="absolute end-[5%] top-[50%] w-[75%]">
        <StepLink select={select} index={brief} className={cn(sheet, row, "p-[3cqw]")}>
          <span className={iconBox}>
            <Icon name="pulse" />
          </span>
          <strong className="text-[3.1cqw]">{t("drop")}</strong>
        </StepLink>
      </div>
      <div {...cue("slide", 3200, 850)} className="absolute start-[8%] top-[69%]">
        <StepLink
          select={select}
          index={plan}
          className={cn(
            row,
            "rounded-full bg-primary px-[3cqw] py-[2cqw] text-primary-foreground hover:text-primary-foreground",
          )}
        >
          <Icon name="right" />
          {t("survey")}
        </StepLink>
      </div>
    </>
  );
}
