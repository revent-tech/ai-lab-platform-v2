import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, soft, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { thin, title, row, between, panel } from "./scene-styles.ts";

export function Campaign({ select }: Walkthrough) {
  const t = useTranslations("motion.growth-officer");
  const [report, draft, calendar] = guideArt["growth-officer"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={report}
        className={cn(sheet, "absolute end-[6%] top-[9%] w-[38%] p-[3cqw]")}
      >
        <span className={thin}>{t("clicks")}</span>
        <span className={cn(between, "mt-[.6cqw]")}>
          <bdi className="text-[5cqw] font-bold">1,240</bdi>
          <bdi {...cue("pop", 4300)} className={accent}>
            ↗ 24%
          </bdi>
        </span>
        <svg viewBox="0 0 140 45" className="mt-[1cqw] w-full rtl:-scale-x-100" aria-hidden="true">
          <path
            {...cue("draw", 3000, 1800)}
            pathLength="1"
            strokeDasharray="1"
            fill="none"
            stroke="var(--color-brand-purple)"
            strokeWidth="4"
            strokeLinecap="round"
            d="M3 41L20 33Q25 30 32 33L45 35L64 20L82 26L100 13L113 17L136 4"
          />
        </svg>
      </StepLink>
      <StepLink
        select={select}
        index={draft}
        className={cn(sheet, "absolute start-[6%] top-[9%] w-[47%] p-[3cqw]")}
      >
        <span className={row}>
          <img
            src="/media/tools/meta_instagram.svg"
            alt=""
            className="size-[5cqw] rounded-[1cqw]"
          />
          <strong>{t("post")}</strong>
        </span>
        <span {...cue("type", 1650, 1250)} className="my-[2cqw] block font-medium">
          {t("draft")}
        </span>
        <span {...cue("rise", 2600)} className={cn(row, thin)}>
          <Icon name="check" />
          English · العربية
        </span>
      </StepLink>
      <StepLink select={select} index={calendar} className={cn(panel, "top-[48%]")}>
        <span className={between}>
          <strong className={title}>{t("title")}</strong>
          <Icon name="calendar" className={accent} />
        </span>
        <span className="my-[2.3cqw] grid grid-cols-5 gap-[1cqw]">
          {[6, 7, 8, 9, 10].map((day, i) => (
            <span
              key={day}
              {...cue("focus", 150 + i * 235)}
              className={cn(
                soft,
                "grid h-[9cqw] place-items-center rounded-[2cqw] text-[3.2cqw] font-medium",
                i === 2 && "bg-primary text-primary-foreground dark:bg-primary",
              )}
            >
              {day}
            </span>
          ))}
        </span>
        <span className={row}>
          <span className="size-[1.6cqw] rounded-full bg-(--color-brand-purple)" />
          {t("launch")}
        </span>
      </StepLink>
    </>
  );
}
