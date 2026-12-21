import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { Art } from "./Art.tsx";
import { thin, row, between, strip, rule } from "./scene-styles.ts";

export function Offer({ select }: Walkthrough) {
  const t = useTranslations("motion.offer-letter");
  const [templates, preview, details] = guideArt["offer-letter"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={templates}
        className={cn(
          sheet,
          row,
          "absolute start-[5%] top-[11%] z-10 rounded-full px-[3cqw] py-[1.8cqw]",
        )}
      >
        <Icon name="grid" className={accent} />
        {t("templates")}
      </StepLink>
      <div
        {...cue("page", 300, 1100)}
        className={cn(
          sheet,
          "absolute start-[16%] top-[9%] flex h-[72%] w-[68%] flex-col px-[5cqw] py-[4cqw]",
        )}
      >
        <div className={cn(row, "justify-end border-b border-(--border-default) pb-[2cqw]")}>
          <strong>{t("brand")}</strong>
          <Art id={1} />
        </div>
        <StepLink
          select={select}
          index={preview}
          className="order-2 mt-[4cqw] grid grid-cols-2 gap-[4cqw] rounded-lg"
        >
          {(["employer", "candidate"] as const).map((k, i) => (
            <span key={k} className={thin}>
              <span
                {...cue("grow", 3100 + i * 400)}
                className="mb-[1.5cqw] block h-px origin-left bg-(--text-secondary) rtl:origin-right"
              />
              {t(k)}
            </span>
          ))}
        </StepLink>
        <StepLink select={select} index={details} className="order-1 mt-[3cqw] block rounded-lg">
          <strong className="text-[4.3cqw]">{t("title")}</strong>
          <span {...cue("type", 1200, 1050)} className="my-[2cqw] block font-medium">
            {t("role")} · {t("location")}
          </span>
          <span {...cue("type", 2100, 840)} className={cn(between, thin)}>
            {t("start")}
            <b className="text-foreground">{t("date")}</b>
          </span>
          <span className="my-[3cqw] grid gap-[1.5cqw]">
            {[98, 87, 65].map((w, i) => (
              <span
                key={w}
                {...cue("grow", 2400 + i * 170)}
                style={{ width: w + "%" }}
                className={cn(rule, "origin-left rtl:origin-right")}
              />
            ))}
          </span>
        </StepLink>
      </div>
      <span
        {...cue("pop", 4250)}
        className={cn(
          strip,
          "pointer-events-none absolute end-[6%] bottom-[17%] bg-primary text-primary-foreground",
        )}
      >
        <Icon name="printer" />
        {t("ready")}
      </span>
    </>
  );
}
