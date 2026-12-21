import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { accent, soft, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { thin, title, row, between, panel } from "./scene-styles.ts";

export function Traffic({ select }: Walkthrough) {
  const t = useTranslations("motion.business-dashboard");
  const [daily, site, insight] = guideArt["business-dashboard"].steps;
  return (
    <div className={cn(panel, "top-[8%] flex flex-col")}>
      <StepLink select={select} index={daily} className="order-2 block rounded-xl">
        <span className="my-[3cqw] grid grid-cols-2">
          {(["sessions", "clicks"] as const).map((key, i) => (
            <span key={key} {...cue("rise", i * 500)} className="grid gap-[.4cqw]">
              <span className={cn(row, thin)}>
                <span
                  className={cn(
                    "size-[1.5cqw] rounded-full",
                    i ? "bg-(--color-brand-teal)" : "bg-(--color-brand-blue)",
                  )}
                />
                {t(key)}
              </span>
              <strong className="text-[5cqw]">{i ? "760" : "3,200"}</strong>
            </span>
          ))}
        </span>
        <svg className="w-full rtl:-scale-x-100" viewBox="0 0 300 92" aria-hidden="true">
          {[10, 35, 60, 85].map((y) => (
            <path key={y} d={`M0 ${y}H300`} stroke="var(--border-default)" strokeDasharray="3 3" />
          ))}
          {[
            "M3 61L52 46L101 52L150 24L199 34L248 16L297 7",
            "M3 82L52 72L101 74L150 60L199 65L248 52L297 43",
          ].map((d, i) => (
            <path
              key={d}
              {...cue("draw", 700 + i * 800, 2300)}
              d={d}
              stroke={i ? "var(--color-brand-teal)" : "var(--color-brand-blue)"}
              strokeWidth="4"
              fill="none"
              pathLength="1"
              strokeDasharray="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </StepLink>
      <StepLink
        select={select}
        index={site}
        className={cn(between, "order-1 rounded-lg border-b border-(--border-default) pb-[2.4cqw]")}
      >
        <strong className={cn(row, title)}>
          <Icon name="sales" className={accent} />
          {t("title")}
        </strong>
        <span className={thin}>{t("week")}</span>
      </StepLink>
      <div {...cue("rise", 3700)} className="order-3">
        <StepLink
          select={select}
          index={insight}
          className={cn(between, soft, "mt-[2.7cqw] rounded-[2cqw] p-[2.6cqw]")}
        >
          <span className={thin}>{t("top")}</span>
          <strong>{t("page")}</strong>
          <Icon name="up" />
        </StepLink>
      </div>
    </div>
  );
}
