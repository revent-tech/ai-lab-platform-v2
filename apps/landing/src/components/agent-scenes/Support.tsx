import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { accent, soft, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { Art } from "./Art.tsx";
import { thin, title, row, between, panel } from "./scene-styles.ts";

export function Support({ select }: Walkthrough) {
  const t = useTranslations("motion.customer-copilot");
  const [library, reply, policy] = guideArt["customer-copilot"].steps;
  return (
    <div className={cn(panel, "top-[11%]")}>
      <StepLink
        select={select}
        index={library}
        className={cn(between, "rounded-lg border-b border-(--border-default) pb-[3cqw]")}
      >
        <span className={row}>
          <Art id={3} />
          <strong className={title}>{t("title")}</strong>
        </span>
        <span className={thin}>{t("library")}</span>
      </StepLink>
      <div
        {...cue("slide", 250)}
        className={cn(soft, "my-[3cqw] w-fit rounded-[3cqw] rounded-es-none p-[3cqw] text-[3cqw]")}
      >
        {t("question")}
      </div>
      <div className="relative">
        <div aria-hidden="true" className="absolute end-0 top-[2cqw] flex gap-[1cqw]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              {...cue("dots", 1000 + i * 180, 1550)}
              className="size-[2cqw] rounded-full bg-(--color-brand-blue) opacity-0"
            />
          ))}
        </div>
        <div {...cue("rise", 3000)} className="ms-auto w-fit">
          <StepLink
            select={select}
            index={reply}
            className="block rounded-[3cqw] rounded-ee-none bg-(--brand-subtle) p-[3cqw] text-[3cqw]"
          >
            <span className={cn(thin, "mb-[1cqw] block")}>{t("draft")}</span>
            {t("reply")}
          </StepLink>
        </div>
      </div>
      <div {...cue("rise", 1900)}>
        <StepLink
          select={select}
          index={policy}
          className={cn(row, accent, "mt-[4cqw] w-fit rounded-full text-[2.6cqw]")}
        >
          <Icon name="pages" />
          {t("source")}
          <Icon name="next" />
        </StepLink>
      </div>
    </div>
  );
}
