import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { Art } from "./Art.tsx";
import { thin, row, between, panel, strip } from "./scene-styles.ts";

export function Search({ select }: Walkthrough) {
  const t = useTranslations("motion.seo-war-room");
  const [baseline, fix, plan] = guideArt["seo-war-room"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={baseline}
        className={cn(panel, "top-[9%] rounded-full py-[2.5cqw]", row)}
      >
        <Icon name="search" className={accent} />
        <strong {...cue("type", 160, 1200)} className="text-[3.2cqw]">
          {t("query")}
        </strong>
      </StepLink>
      <StepLink select={select} index={fix} className={cn(panel, "top-[24%]")}>
        <span className={row}>
          <Art id={6} />
          <span>
            <bdi className="block">beans.example</bdi>
            <span className={thin}>{t("draft")}</span>
          </span>
        </span>
        <span className="relative my-[3cqw] block text-[3.65cqw] font-bold">
          <span
            {...cue("replace", 1050, 1600)}
            aria-hidden="true"
            className="absolute inset-0 text-muted-foreground opacity-0"
          >
            {t("old")}
          </span>
          <span {...cue("type", 2650, 1350)} className={cn(accent, "block")}>
            {t("new")}
          </span>
        </span>
        <span className={cn(between, thin, "border-t border-(--border-default) pt-[2.5cqw]")}>
          <span>
            {t("views")} <bdi className="font-bold text-foreground">8,400</bdi>
          </span>
          <span>
            {t("clicks")} <bdi className="font-bold text-foreground">168</bdi>
          </span>
        </span>
      </StepLink>
      <div {...cue("rise", 4200)} className="absolute end-[6%] bottom-[16%]">
        <StepLink select={select} index={plan} className={strip}>
          <Icon name="calendar" className={accent} />
          {t("plan")}
        </StepLink>
      </div>
    </>
  );
}
