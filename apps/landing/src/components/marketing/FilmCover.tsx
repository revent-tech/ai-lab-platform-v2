import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon } from "./icons.tsx";

/** Cover of the overview video: the agents on rings, the dark logo and a play button. */
export function FilmCover({
  onWatch,
  ns,
}: {
  onWatch: () => void;
  ns: "partners.film" | "customAgents.film";
}) {
  const t = useTranslations(ns);
  const tCommon = useTranslations("common");
  const art =
    "absolute transition-transform duration-[600ms] group-hover:rotate-12 group-hover:scale-[1.07]";
  return (
    <button
      type="button"
      onClick={onWatch}
      className="group relative isolate flex aspect-video flex-col items-center justify-center gap-[9%] overflow-hidden rounded-[26px] bg-(--color-navy-900) text-(--color-navy-850) shadow-[0_22px_50px_rgb(22_24_55/.12)] [container-type:inline-size] hover:text-(--color-navy-850) max-[740px]:rounded-[22px]"
    >
      <span
        aria-hidden="true"
        dir="ltr"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_24%_90%,color-mix(in_srgb,var(--color-brand-purple)_45%,var(--color-navy-900)),transparent_60%),radial-gradient(ellipse_at_95%_10%,color-mix(in_srgb,var(--color-brand-blue)_35%,var(--color-navy-900)),transparent_65%),repeating-radial-gradient(circle_at_center,transparent_0,transparent_calc(10cqw_-_1px),rgb(255_255_255/.12)_10cqw)]"
      >
        <img
          className={cn(art, "top-[24%] left-[-14%] w-[39%] rotate-[30deg]")}
          src="/media/4.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <img
          className={cn(art, "top-[16%] right-[-11%] w-[36%]")}
          src="/media/1.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <img
          className={cn(art, "top-[-6%] left-[18%] w-[16%]")}
          src="/media/2.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <img
          className={cn(art, "right-[17%] bottom-[-9%] w-[21%]")}
          src="/media/3.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
      </span>
      <img
        className="w-[40%]"
        src="/media/revent-lab-logo-dark.svg"
        width="144"
        height="31"
        alt={tCommon("logoAlt")}
        loading="lazy"
      />
      <span className="flex items-center gap-[.55em] rounded-full bg-white px-[1.2em] py-[.75em] text-[clamp(11px,3cqw,16px)] font-semibold shadow-[0_22px_50px_rgb(22_24_55/.12)]">
        <PIcon name="play" className="size-[.9em]" />
        {t("watch")}
        <small dir="ltr" className="font-medium text-(--text-secondary)">
          {t("duration")}
        </small>
      </span>
    </button>
  );
}
