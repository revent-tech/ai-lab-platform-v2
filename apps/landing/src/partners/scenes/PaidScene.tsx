import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { useAppear } from "@/components/marketing/appear.ts";
import { PIcon } from "@/components/marketing/icons.tsx";
import { card, sheet, flag, flagTick } from "./styles.ts";

const bars = [30, 46, 38, 62, 54, 75, 69, 100];

export function PaidScene() {
  const t = useTranslations("partners.how");
  const [ref, running] = useAppear();
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        card,
        "bg-[linear-gradient(145deg,color-mix(in_srgb,var(--color-brand-teal)_17%,transparent),color-mix(in_srgb,var(--color-brand-blue)_14%,transparent))]",
      )}
    >
      <div
        className={cn(
          sheet,
          "relative w-[64%] rotate-[5deg] group-hover:rotate-0 group-hover:-translate-y-[3%]",
        )}
      >
        <div className="flex items-center gap-[2.4cqw]">
          <PIcon
            name="wallet"
            className="size-[9cqw] rounded-[3cqw] bg-(--color-brand-teal)/20 p-[2cqw] text-[color-mix(in_srgb,var(--color-brand-teal)_60%,var(--color-navy-850))]"
          />
          <b className="font-medium">{t("earnings")}</b>
          <PIcon
            name="trend"
            className="ms-auto text-[color-mix(in_srgb,var(--color-brand-teal)_60%,var(--color-navy-850))]"
          />
        </div>
        <div dir="ltr" className="mt-[4cqw] flex h-[17cqw] items-end gap-[1.7cqw]">
          {bars.map((h, i) => (
            <s
              key={i}
              style={{ height: `${h}%` }}
              className={cn(
                "flex-1 origin-bottom rounded-[1cqw] no-underline",
                i === bars.length - 1
                  ? "bg-[color-mix(in_srgb,var(--color-brand-teal)_85%,var(--color-navy-850))]"
                  : "bg-(--color-brand-teal)/30",
                running && "animate-bars",
              )}
            />
          ))}
        </div>
      </div>
      <span className={cn(flag, "start-[10%] bottom-[14%] group-hover:-translate-y-[5px]")}>
        <PIcon name="check" className={flagTick} />
        {t("paid")}
      </span>
    </div>
  );
}
