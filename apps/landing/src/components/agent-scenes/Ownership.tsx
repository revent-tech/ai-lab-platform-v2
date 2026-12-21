import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { thin, title, row, between, panel } from "./scene-styles.ts";

export function Ownership({ select }: Walkthrough) {
  const t = useTranslations("motion.cap-table-officer");
  const [check, round, owners] = guideArt["cap-table-officer"].steps;
  return (
    <div className={cn(panel, "top-[10%]")}>
      <StepLink select={select} index={check} className={cn(row, thin, "w-fit rounded-md")}>
        <Icon name="check" className={accent} />
        {t("total")}
      </StepLink>
      <StepLink select={select} index={round} className="mt-[2cqw] block rounded-xl">
        <span className={between}>
          <strong className={title}>{t("title")}</strong>
          <span className="rounded-full bg-secondary px-[2cqw] py-[1cqw] text-[2.45cqw]">
            + {t("round")}
          </span>
        </span>
        <span className="my-[3cqw] flex justify-evenly">
          {(["before", "after"] as const).map((k, i) => (
            <span key={k} className="grid justify-items-center gap-[1.6cqw]">
              <span className="relative grid size-[26cqw] place-items-center">
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 size-full -rotate-90"
                  viewBox="0 0 100 100"
                  fill="none"
                  strokeWidth="11"
                >
                  <circle cx="50" cy="50" r="41" stroke="var(--border-default)" />
                  <circle
                    {...cue("draw", i * 950, 1300)}
                    cx="50"
                    cy="50"
                    r="41"
                    stroke="var(--color-brand-blue)"
                    pathLength="1"
                    strokeDasharray="1"
                  />
                  {i === 1 && (
                    <circle
                      {...cue("expand", 2400, 1250)}
                      cx="50"
                      cy="50"
                      r="41"
                      stroke="var(--color-brand-teal)"
                      pathLength="100"
                      strokeDasharray="20 80"
                    />
                  )}
                </svg>
                <bdi {...cue("pop", i ? 3300 : 800)} className="text-[4.7cqw] font-bold">
                  {i ? "80%" : "100%"}
                </bdi>
              </span>
              <span className={thin}>{t(k)}</span>
            </span>
          ))}
        </span>
      </StepLink>
      <StepLink
        select={select}
        index={owners}
        className={cn(between, "rounded-lg border-t border-(--border-default) pt-[3cqw]")}
      >
        {(["founder", "investor"] as const).map((k, i) => (
          <span key={k} {...cue("rise", 3700 + i * 260)} className={row}>
            <span
              className={cn(
                "size-[2cqw] rounded-full",
                i ? "bg-(--color-brand-teal)" : "bg-(--color-brand-blue)",
              )}
            />
            {t(k)} <bdi className="font-bold">{i ? "20%" : "80%"}</bdi>
          </span>
        ))}
      </StepLink>
    </div>
  );
}
