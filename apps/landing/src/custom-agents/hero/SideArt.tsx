import { cn } from "@repo/ui/lib/utils";
import { PIcon } from "@/components/marketing/icons.tsx";
import { sides, type Side } from "./sides.ts";

export function SideArt({
  id,
  modelRef,
}: {
  id: Side;
  modelRef: React.RefObject<HTMLDivElement | null>;
}) {
  const s = sides[id];
  return (
    <div
      className={cn(
        "absolute top-1/2 aspect-[450/480] w-[28%] -translate-y-1/2 [container-type:inline-size] max-[740px]:w-[48%]",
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
          r="6"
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
      {s.apps.map((a) => (
        <span
          key={a.src}
          className={cn(
            "absolute grid aspect-square w-[18%] animate-[drift_3.5s_ease-in-out_infinite_alternate] place-items-center rounded-[27%] border border-border bg-white shadow-[0_12px_30px_rgb(30_33_68/.1)] max-[740px]:w-[21%]",
            a.cls,
          )}
        >
          <img
            className="size-[55%] object-contain"
            src={`/media/tools/${a.src}.svg`}
            alt=""
            width="40"
            height="40"
          />
        </span>
      ))}
      <PIcon name="shine" className={cn("absolute h-auto w-[7%] animate-twinkle", s.spark)} />
    </div>
  );
}
