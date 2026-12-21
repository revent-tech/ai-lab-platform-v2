import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { Art } from "./Art.tsx";
import { thin, title, row, between, rule, fill } from "./scene-styles.ts";

export function Candidates({ select }: Walkthrough) {
  const t = useTranslations("motion.candidate-screen");
  const [files, review, weights] = guideArt["candidate-screen"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={files}
        className="absolute start-[4%] top-[8%] h-[50%] w-[45%] rounded-[3cqw]"
      >
        {[-12, -5, 3].map((angle, i) => (
          <span
            key={angle}
            style={{ rotate: angle + "deg" }}
            aria-hidden={i !== 2}
            className={cn(sheet, "absolute inset-[9%] block p-[3cqw]")}
            {...cue("page", i * 340, 800)}
          >
            <span className={row}>
              <Art id={4} />
              <strong>{t("files")}</strong>
            </span>
            <span className="mt-[4cqw] grid gap-[2cqw]">
              {["100%", "72%", "90%", "56%"].map((w) => (
                <span key={w} className={rule} style={{ width: w }} />
              ))}
            </span>
          </span>
        ))}
      </StepLink>
      <div {...cue("rise", 3000)} className="absolute inset-x-[9%] top-[59%]">
        <StepLink select={select} index={review} className={cn(sheet, "block p-[3cqw]")}>
          <span className={cn(row, thin)}>
            <Icon name="search" />
            {t("evidence")}
          </span>
          <strong className="mt-[1cqw] block text-[3.4cqw]">{t("quote")}</strong>
        </StepLink>
      </div>
      <StepLink
        select={select}
        index={weights}
        className={cn(sheet, "absolute end-[5%] top-[16%] w-[48%] p-[3.4cqw]")}
      >
        <strong className={title}>{t("criteria")}</strong>
        {(["experience", "skills"] as const).map((k, i) => (
          <span key={k} className="mt-[3cqw] block">
            <span className={between}>
              {t(k)}
              <bdi>{i ? "40%" : "60%"}</bdi>
            </span>
            <span className="mt-[1cqw] block h-[2cqw] rounded-full bg-(--border-default)">
              <span
                {...cue("grow", 1400 + i * 550, 970)}
                style={{ width: i ? "40%" : "60%" }}
                className={cn(fill, i === 1 && "bg-(--color-accent-magenta)")}
              />
            </span>
          </span>
        ))}
      </StepLink>
    </>
  );
}
