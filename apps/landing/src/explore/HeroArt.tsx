import { cn } from "@repo/ui/lib/utils";
import { agentArt, type AgentSlug } from "@/data.ts";

/** Where each picture floats beside the title. On small screens they line up above it. */
const pieces: { slug: AgentSlug; place: string }[] = [
  { slug: "growth-officer", place: "start-[7%] top-[13%] w-[150px]" },
  { slug: "business-pulse", place: "start-[17%] top-[56%] w-[118px] [animation-delay:-1.7s]" },
  { slug: "ceo-brain", place: "start-[2%] top-[63%] w-[104px] [animation-delay:-3.4s]" },
  { slug: "sales-officer", place: "end-[7%] top-[11%] w-[142px] [animation-delay:-2.3s]" },
  { slug: "customer-copilot", place: "end-[17%] top-[58%] w-[112px] [animation-delay:-4.1s]" },
  { slug: "brand-radar", place: "end-[2%] top-[61%] w-[116px] [animation-delay:-.8s]" },
];

export function HeroArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-[min(100%,1500px)] -translate-x-1/2 max-[950px]:static max-[950px]:mb-6 max-[950px]:flex max-[950px]:w-full max-[950px]:translate-x-0 max-[950px]:justify-center max-[950px]:gap-1.5"
    >
      {pieces.map(({ slug, place }) => (
        <img
          key={slug}
          className={cn(
            "absolute animate-float drop-shadow-[0_13px_9px_color-mix(in_srgb,var(--color-navy-850)_14%,transparent)] motion-reduce:animate-none max-[1250px]:scale-[.8] max-[950px]:static max-[950px]:w-[clamp(46px,13vw,84px)] max-[950px]:scale-100",
            place,
          )}
          src={agentArt(slug, 320)}
          width="320"
          height="320"
          alt=""
        />
      ))}
    </div>
  );
}
