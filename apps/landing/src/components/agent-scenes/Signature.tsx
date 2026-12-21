import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, soft, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";
import { cue } from "@/components/scene-timing.ts";
import { thin, title, row, panel, rule } from "./scene-styles.ts";

export function Signature({ select }: Walkthrough) {
  const t = useTranslations("motion.signature-generator");
  const [brand, copy, details] = guideArt["signature-generator"].steps;
  return (
    <>
      <div className={cn(panel, "top-[11%] pb-[6cqw]")}>
        <strong className={cn(row, title, "border-b border-(--border-default) pb-[2.8cqw]")}>
          <Icon name="pages" className={accent} />
          {t("title")}
        </strong>
        <div aria-hidden="true" className="my-[4cqw] grid gap-[2cqw]">
          {[35, 90, 66].map((w) => (
            <div key={w} style={{ width: w + "%" }} className={rule} />
          ))}
        </div>
        <div className={cn(soft, "flex items-center gap-[3cqw] rounded-[2.4cqw] p-[3cqw]")}>
          <StepLink
            select={select}
            index={brand}
            className="grid justify-items-center gap-[1cqw] rounded-lg"
          >
            <img
              alt=""
              src="/media/0-160.webp"
              {...cue("pop", 350, 800)}
              className="size-[12cqw]"
            />
            <strong {...cue("rise", 980)} className="text-[2.5cqw]">
              {t("brand")}
            </strong>
          </StepLink>
          <StepLink
            select={select}
            index={details}
            className="grid gap-[.9cqw] rounded-lg border-s-2 border-(--color-brand-purple) ps-[3cqw]"
          >
            <strong {...cue("type", 1300, 850)} className={title}>
              {t("name")}
            </strong>
            <span {...cue("type", 2100, 730)}>{t("role")}</span>
            <bdi {...cue("type", 2750, 900)} className={cn(thin, accent)}>
              lina@palm.example
            </bdi>
            <span {...cue("rise", 3650)} className={row}>
              <img src="/media/tools/linkedin.svg" className="size-[3cqw]" alt="LinkedIn" />
              <bdi className={thin}>palm.example</bdi>
            </span>
          </StepLink>
        </div>
      </div>
      <div {...cue("pop", 4550)} className="absolute end-[12%] top-[68%]">
        <StepLink
          select={select}
          index={copy}
          className={cn(sheet, row, "rounded-full px-[3cqw] py-[2cqw] font-medium")}
        >
          <Icon name="check" className={accent} />
          {t("copy")}
        </StepLink>
      </div>
    </>
  );
}
