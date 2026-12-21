import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { sides, type Side } from "./sides.ts";

export function SideArt({
  id,
  modelRef,
}: {
  id: Side;
  modelRef: React.RefObject<HTMLDivElement | null>;
}) {
  const t = useTranslations("partners");
  const s = sides[id];
  return (
    <div
      className={cn(
        "absolute top-1/2 aspect-[450/480] w-[29%] -translate-y-1/2 [container-type:inline-size] max-[940px]:w-[28%] max-[740px]:w-[49%]",
        s.tone,
        s.box,
      )}
    >
      <svg
        className="absolute inset-0 size-full overflow-visible text-(--tone)"
        viewBox="0 0 450 480"
        fill="none"
      >
        <path
          d={s.route}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="4 8"
          strokeLinecap="round"
          className="animate-trace opacity-50 max-[740px]:[stroke-dasharray:6_10] max-[740px]:[stroke-width:2]"
        />
        <circle
          cx={s.end[0]}
          cy={s.end[1]}
          r="5"
          fill="currentColor"
          stroke="var(--background)"
          strokeWidth="3"
        />
      </svg>
      <div className={cn("absolute aspect-square w-[72%] animate-drift", s.figure)}>
        <div
          ref={modelRef}
          className={cn("absolute inset-0 bg-contain bg-center bg-no-repeat", s.model)}
        />
      </div>
      <div
        className={cn(
          "absolute animate-cursor text-[clamp(14px,4cqw,18px)] text-(--tone) drop-shadow-[0_5px_6px_rgb(22_24_55/.1)] max-[740px]:text-[11px]",
          s.pointer,
        )}
      >
        <PIcon name="cursor" className="absolute start-[-1.5em] top-[-1.45em] size-[1.48em]" />
        <b
          dir="auto"
          className="block rounded-full px-[1.07em] py-[.4em] leading-[1.25] font-semibold text-(--text-on-brand) rtl:-scale-x-100"
        >
          {id === "partner" ? t("you") : t("brand")}
        </b>
      </div>
      <img
        className={cn(
          "absolute animate-drift-fast drop-shadow-[0_8px_8px_rgb(22_24_55/.09)]",
          s.satellite,
        )}
        src={`/media/${s.art}.webp`}
        alt=""
        width="320"
        height="320"
      />
      <PIcon name="shine" className={cn("absolute h-auto w-[7%] animate-twinkle", s.spark)} />
    </div>
  );
}
