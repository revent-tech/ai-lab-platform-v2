import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, soft, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";

export function Pipeline({ select }: Walkthrough) {
  const t = useTranslations("motion.sales");
  const [lead, review, proposal] = guideArt["sales-officer"].steps;
  const lanes = [
    { key: "lead", index: lead },
    { key: "proposal", index: proposal },
    { key: "review", index: review },
  ] as const;
  return (
    <div className={cn(sheet, "absolute inset-x-[4%] top-[10%] h-[73%] overflow-hidden")}>
      <div className="flex h-[22%] items-center justify-between px-[4cqw]">
        <strong className="flex items-center gap-[1.6cqw] text-[3.55cqw]">
          <Icon name="sales" className={accent} />
          {t("title")}
        </strong>
        <span className="text-[2.6cqw] text-muted-foreground">{t("period")}</span>
      </div>
      <div className="relative mx-[2cqw] grid h-[58%] grid-cols-3">
        {lanes.map(({ key, index }) => (
          <StepLink
            key={key}
            index={index}
            select={select}
            className={cn(soft, "mx-[.55cqw] rounded-[2cqw] pt-[2cqw] text-center font-medium")}
          >
            {t(key)}
            <span
              aria-hidden="true"
              className="mx-[1.6cqw] mt-[8.4cqw] grid h-[18cqw] place-items-center rounded-[2cqw] border border-dashed border-(--border-strong) text-[4cqw] text-muted-foreground"
            >
              <Icon name={key === "lead" ? "hr" : key === "review" ? "shield" : "pages"} />
            </span>
          </StepLink>
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[16.66%] top-[25%] h-[.6cqw] bg-(--border-default)"
        >
          <div
            data-motion="route"
            className="h-full origin-left bg-(--color-brand-purple) rtl:origin-right"
          />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ insetInlineStart: i * 50 + "%" }}
              className="absolute top-1/2 size-[2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-brand-purple) rtl:translate-x-1/2"
            />
          ))}
        </div>
        <div
          data-motion="deal"
          className="pointer-events-none absolute end-0 top-[36%] w-1/3 px-[1.1cqw]"
        >
          <div
            className={cn(
              sheet,
              "min-h-[21cqw] rounded-[2.3cqw] border-(--color-brand-purple) p-[2cqw]",
            )}
          >
            <img src="/media/2-160.webp" alt="" className="mb-[.9cqw] size-[6cqw]" />
            <div className="text-[2.55cqw] font-medium">{t("client")}</div>
            <bdi className="text-[3.4cqw] font-bold">{t("value")}</bdi>
          </div>
        </div>
      </div>
      <div className="flex h-[20%] items-center justify-between gap-[1cqw] px-[3.5cqw] text-[2.6cqw]">
        <span>{t("deal")}</span>
        <span
          data-motion="review"
          className="flex items-center gap-[1cqw] rounded-full bg-secondary px-[2cqw] py-[1cqw] font-medium"
        >
          <Icon name="clock" />
          {t("pending")}
        </span>
      </div>
    </div>
  );
}
