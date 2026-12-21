import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { Art } from "./Art.tsx";
import { thin, title, row, between } from "./scene-styles.ts";

export function Radar({ select }: Walkthrough) {
  const t = useTranslations("motion.brand-radar");
  const [sources, result, plan] = guideArt["brand-radar"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={sources}
        className={cn(
          sheet,
          "absolute start-[6%] top-[10%] grid w-[52%] justify-items-center gap-[1.8cqw] p-[3.5cqw]",
        )}
      >
        <strong className={title}>{t("name")}</strong>
        <span className="relative grid size-[42cqw] place-items-center overflow-hidden rounded-full bg-(--color-navy-900)">
          {[32, 57, 80, 98].map((size) => (
            <span
              key={size}
              style={{ width: size + "%" }}
              className="absolute aspect-square rounded-full border border-(--color-brand-teal)/35"
            />
          ))}
          <span
            {...cue("turn", 0, 4600)}
            className="absolute inset-0 bg-[conic-gradient(from_270deg,transparent_0deg,var(--color-brand-teal)_89deg,transparent_90deg)] opacity-45"
          />
          {[
            [72, 24, 460],
            [73, 68, 1690],
            [24, 74, 2800],
            [31, 39, 3780],
            [43, 16, 4440],
          ].map(([x, y, delay]) => (
            <span
              key={x}
              style={{ left: x + "%", top: y + "%" }}
              {...cue("pop", delay!)}
              className="absolute size-[2.2cqw] rounded-full bg-(--color-accent-sky) shadow-[0_0_2cqw_var(--color-brand-teal)]"
            />
          ))}
          <span className="z-10">
            <Art id={4} />
          </span>
        </span>
        <span className={thin}>{t("sources")}</span>
      </StepLink>
      <div {...cue("slide", 1950)} className="absolute end-[4%] top-[24%] w-[43%]">
        <StepLink
          select={select}
          index={result}
          className={cn(sheet, "grid gap-[2.4cqw] p-[3.3cqw]")}
        >
          <strong className={cn(row, "text-[3cqw]")}>
            <Icon name="clock" className={accent} />
            {t("conflict")}
          </strong>
          {(["site", "listing"] as const).map((k, i) => (
            <span key={k} className={between}>
              {t(k)}
              <bdi className="font-bold">{i ? "09:00" : "08:00"}</bdi>
            </span>
          ))}
        </StepLink>
      </div>
      <div {...cue("pop", 4550)} className="absolute end-[7%] top-[68%]">
        <StepLink
          select={select}
          index={plan}
          className={cn(
            row,
            "rounded-full bg-primary px-[3.2cqw] py-[2cqw] text-primary-foreground hover:text-primary-foreground",
          )}
        >
          <Icon name="right" />
          {t("action")}
        </StepLink>
      </div>
    </>
  );
}
