import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import { sheet, accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";

export function Review({ select }: Walkthrough) {
  const t = useTranslations("motion.contract");
  const [findings, coverage, ask] = guideArt["contract-sentinel"].steps;
  return (
    <>
      <div
        className={cn(sheet, "absolute start-[9%] top-[9%] h-[75%] w-[69%] -rotate-3 rtl:rotate-3")}
      />
      <div className={cn(sheet, "absolute start-[12%] top-[8%] h-[75%] w-[70%] p-[5cqw]")}>
        <div className="flex items-center gap-[1.4cqw] text-[2.4cqw] text-muted-foreground">
          <Icon name="pages" />
          {t("file")}
        </div>
        <strong className="mt-[2cqw] block text-[4cqw]">{t("title")}</strong>
        <div aria-hidden="true" className="my-[3cqw] grid gap-[1.25cqw]">
          {["100%", "85%", "92%"].map((w) => (
            <span
              key={w}
              className="h-[1cqw] rounded-full bg-(--border-default)"
              style={{ width: w }}
            />
          ))}
        </div>
        <StepLink
          index={findings}
          select={select}
          className="relative block w-fit rounded-md px-[1cqw] py-[.6cqw] font-bold"
        >
          <span
            data-motion="renew"
            className="absolute inset-0 origin-left rounded-md bg-(--color-accent-amber) opacity-25 rtl:origin-right"
          />
          {t("clause")}
        </StepLink>
        <div className="mt-[1.4cqw] max-w-[83%] leading-[1.65]">{t("terms")}</div>
        <div
          aria-hidden="true"
          className="mt-[3cqw] h-[1cqw] w-3/5 rounded-full bg-(--border-default)"
        />
        <span
          data-motion="scanner"
          className="pointer-events-none absolute inset-x-[-3%] z-10 h-[3cqw] rounded-full bg-[linear-gradient(to_right,var(--color-brand-purple),transparent_8%,transparent_92%,var(--color-brand-purple))] bg-[color-mix(in_srgb,var(--color-brand-purple)_15%,transparent)] opacity-0 blur-[.3cqw]"
        />
      </div>
      <div data-motion="clause" className="absolute end-[4%] top-[18%] focus-within:opacity-100!">
        <StepLink
          select={select}
          index={coverage}
          className={cn(
            sheet,
            "flex items-center gap-[1.2cqw] rounded-full px-[2.6cqw] py-[1.7cqw] font-medium",
          )}
        >
          <Icon name="shield" className={accent} />
          {t("check")}
        </StepLink>
      </div>
      <div data-motion="finding" className="absolute end-[6%] top-[60%] w-[61%]">
        <StepLink select={select} index={ask} className={cn(sheet, "block px-[3cqw] py-[2.5cqw]")}>
          <strong className="flex items-center justify-between gap-1 text-[3cqw]">
            {t("finding")}
            <Icon name="up" className={accent} />
          </strong>
          <span className="mt-[1cqw] flex justify-between text-[2.6cqw]">
            <span>{t("agreement")}</span>
            <span>{t("policy")}</span>
          </span>
          <span className="mt-[1.6cqw] block h-[1.1cqw] overflow-hidden rounded-full bg-(--border-default)">
            <span
              data-motion="notice"
              className="block h-full w-1/2 origin-left bg-(--color-accent-amber) rtl:origin-right"
            />
          </span>
        </StepLink>
      </div>
    </>
  );
}
