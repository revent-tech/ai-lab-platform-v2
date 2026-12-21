import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "@/lib/guide-art.ts";
import { Icon } from "@/components/Icon.tsx";
import type { IconName } from "@/data.ts";
import { sheet, accent, StepLink, type Walkthrough } from "@/components/MotionParts.tsx";

export function Brief({ select }: Walkthrough) {
  const t = useTranslations("motion.brief");
  const [capture, priorities, ask] = guideArt["ceo-brain"].steps;
  const icons: IconName[] = ["calendar", "pages", "history"];
  return (
    <>
      <svg
        viewBox="0 0 100 92"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full rtl:-scale-x-100"
      >
        {["M17 16 C17 29 50 18 50 37", "M50 16 V37", "M83 16 C83 29 50 18 50 37"].map((d, i) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke="var(--border-strong)" strokeWidth=".32" />
            <path
              data-motion={"pulse" + i}
              d={d}
              pathLength="1"
              strokeDasharray=".12 1"
              stroke="var(--color-brand-teal)"
              strokeWidth=".95"
              opacity="0"
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-[3%] top-[8%] grid grid-cols-3 gap-[4%]">
        {(["calendar", "notes", "email"] as const).map((label, i) => (
          <span
            key={label}
            data-motion={"source" + i}
            className={cn(
              sheet,
              "flex items-center justify-center gap-[1.3cqw] rounded-full py-[2cqw] font-medium",
            )}
          >
            <Icon className={accent} name={icons[i]!} />
            {t(label)}
          </span>
        ))}
      </div>
      <img
        data-motion="brain"
        src="/media/1-320.webp"
        alt=""
        className="absolute inset-x-[39%] top-[20%] z-10 w-[22%] drop-shadow-lg"
      />
      <div
        className={cn(
          sheet,
          "absolute inset-x-[10%] top-[37%] flex flex-col px-[4cqw] pt-[6.5cqw] pb-[2cqw]",
        )}
      >
        <div className="mb-[1.6cqw] flex items-center justify-between">
          <strong className="text-[3.8cqw]">{t("title")}</strong>
          <span
            data-motion="assembled"
            className="flex items-center gap-[.8cqw] text-[2.45cqw] text-muted-foreground"
          >
            <Icon name="check" />
            {t("ready")}
          </span>
        </div>
        {(
          [
            { key: "meeting", index: priorities, n: 0 },
            { key: "notesLine", index: capture, n: 1 },
            { key: "quote", index: ask, n: 2 },
          ] as const
        ).map(({ key, index, n }) => (
          <div
            key={key}
            data-motion={"line" + n}

            className="border-t border-(--border-subtle)"
          >
            <StepLink
              select={select}
              index={index}
              className="flex h-[8.7cqw] items-center gap-[2cqw] rounded-lg px-[.8cqw]"
            >
              <Icon name={icons[n]!} className={accent} />
              <span className="font-medium">{t(key)}</span>
              <Icon name="next" className="ms-auto size-[2.6cqw]" />
            </StepLink>
          </div>
        ))}
      </div>
    </>
  );
}
