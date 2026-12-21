import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { card } from "./styles.ts";

const fan =
  "absolute flex h-[62%] w-[32%] flex-col items-center justify-center rounded-[4cqw] border border-white text-[3.3cqw] shadow-[0_12px_30px_color-mix(in_srgb,var(--color-brand-purple)_14%,transparent)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.3,1)] max-[740px]:h-[69%]";

export function BuildScene() {
  const t = useTranslations("partners.how");
  return (
    <div
      aria-hidden="true"
      className={cn(
        card,
        "bg-[linear-gradient(125deg,color-mix(in_srgb,var(--color-brand-purple)_15%,transparent),color-mix(in_srgb,var(--color-brand-magenta)_10%,transparent))]",
      )}
    >
      <div
        className={cn(
          fan,
          "translate-x-[-70%] translate-y-[12%] -rotate-[14deg] bg-[linear-gradient(white,color-mix(in_srgb,var(--color-brand-blue)_20%,white))] group-hover:translate-x-[-86%] group-hover:translate-y-[8%] group-hover:-rotate-[18deg]",
        )}
      >
        <img
          className="mb-[2cqw] w-[82%]"
          src="/media/3.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <b className="font-medium">{t("sales")}</b>
      </div>
      <div
        className={cn(
          fan,
          "translate-x-[70%] translate-y-[12%] rotate-[14deg] bg-[linear-gradient(white,color-mix(in_srgb,var(--color-accent-amber)_22%,white))] group-hover:translate-x-[86%] group-hover:translate-y-[8%] group-hover:rotate-[18deg]",
        )}
      >
        <img
          className="mb-[2cqw] w-[82%]"
          src="/media/2.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <b className="font-medium">{t("custom")}</b>
      </div>
      <div
        className={cn(
          fan,
          "translate-y-[-7%] bg-[linear-gradient(white,color-mix(in_srgb,var(--color-brand-purple)_16%,white))] group-hover:translate-y-[-14%]",
        )}
      >
        <img
          className="mb-[2cqw] w-[82%]"
          src="/media/0.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <b className="font-medium">{t("growth")}</b>
      </div>
    </div>
  );
}
