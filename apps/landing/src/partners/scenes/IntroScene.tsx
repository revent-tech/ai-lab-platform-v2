import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { card, sheet, flag, flagTick } from "./styles.ts";

export function IntroScene() {
  const t = useTranslations("partners.how");
  return (
    <div
      aria-hidden="true"
      className={cn(
        card,
        "bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-brand-blue)_15%,transparent),color-mix(in_srgb,var(--color-brand-purple)_26%,transparent))]",
      )}
    >
      <div
        className={cn(
          sheet,
          "relative w-[59%] -rotate-6 group-hover:rotate-0 group-hover:-translate-y-[3%]",
        )}
      >
        <div className="flex items-center gap-[2.4cqw]">
          <PIcon
            name="user"
            className="size-[10cqw] rounded-full bg-(--color-brand-purple)/15 p-[2cqw] text-(--color-brand-purple)"
          />
          <div>
            <b className="block font-medium">{t("referral")}</b>
            <small className="block text-[3.2cqw] text-(--text-secondary)">{t("company")}</small>
          </div>
        </div>
        <div className="relative mt-[4cqw] mb-[6cqw] h-[2cqw] rounded-[2cqw] bg-(--surface-muted) after:absolute after:inset-[4cqw_35%_0_0] after:h-full after:rounded-[2cqw] after:bg-(--surface-muted) after:content-['']" />
        <div className="absolute -end-[6cqw] -top-[6cqw] grid size-[14cqw] rotate-[11deg] place-items-center rounded-[4cqw] bg-(--brand-fill) text-[5.5cqw] text-(--text-on-brand) shadow-[0_6px_12px_color-mix(in_srgb,var(--brand-fill)_27%,transparent)]">
          <PIcon name="send" />
        </div>
      </div>
      <span className={cn(flag, "end-[14%] bottom-[16%] group-hover:-translate-y-[5px]")}>
        <PIcon name="check" className={flagTick} />
        {t("sent")}
      </span>
    </div>
  );
}
