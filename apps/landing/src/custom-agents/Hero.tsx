import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { usePoses } from "@/components/marketing/poses.ts";
import { gradientText } from "@/lib/layout.ts";

const SHEETS = ["/media/custom-agents/frames-3.webp", "/media/custom-agents/frames-4.webp"];

const sides = {
  incoming: {
    tone: "[--tone:var(--color-brand-blue)]",
    box: "left-[-0.4%]",
    route: "M-6 325C85 456 355 397 343 319S185 260 105 179C48 122 151 56 301 49",
    end: [301, 49],
    figure:
      "left-[8%] top-[22%] drop-shadow-[0_22px_14px_color-mix(in_srgb,var(--color-brand-indigo)_17%,transparent)] max-[740px]:top-[18%] max-[740px]:w-[76%]",
    model: "bg-[url(/media/3.webp)]",
    spark: "left-[19%] top-[13%] text-(--color-brand-blue)",
    apps: [
      {
        src: "gmail",
        cls: "left-1/2 top-[1%] -rotate-[10deg] max-[740px]:left-[60%] max-[740px]:top-[7%]",
      },
      { src: "drive", cls: "left-[64%] top-[67%] rotate-[10deg] [animation-delay:-2.2s]" },
    ],
  },
  outgoing: {
    tone: "[--tone:color-mix(in_srgb,var(--color-accent-magenta)_75%,var(--color-brand-purple))]",
    box: "right-[-0.4%]",
    route: "M463 124C313 13 65 91 102 183S373 230 367 322C364 397 208 446 117 421",
    end: [117, 421],
    figure:
      "left-[20%] top-[17%] [animation-delay:-4s] drop-shadow-[0_22px_14px_color-mix(in_srgb,var(--color-accent-magenta)_14%,transparent)] max-[740px]:top-[20%] max-[740px]:w-[76%]",
    model: "bg-[url(/media/4.webp)]",
    spark: "left-[19%] top-[76%] text-(--color-accent-magenta)",
    apps: [
      {
        src: "slack",
        cls: "left-[11%] top-[17%] -rotate-[9deg] [animation-delay:-1.4s] max-[740px]:left-[6%] max-[740px]:top-[13%]",
      },
      {
        src: "calendar",
        cls: "left-[61%] top-[76%] rotate-[9deg] [animation-delay:-3s] max-[740px]:left-[53%] max-[740px]:top-[68%]",
      },
    ],
  },
} as const;
type Side = keyof typeof sides;

function SideArt({ id, modelRef }: { id: Side; modelRef: React.RefObject<HTMLDivElement | null> }) {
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

export function Hero({ onWatch }: { onWatch: () => void }) {
  const t = useTranslations("customAgents");
  const [paused, setPaused] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const [models] = useState(() => [a, b]);
  usePoses(hero, models, paused, SHEETS);

  // The site's own convention: body.paused stops every animation (see global.css).
  useEffect(() => {
    document.body.classList.toggle("paused", paused);
    return () => document.body.classList.remove("paused");
  }, [paused]);

  return (
    <section
      ref={hero}
      aria-labelledby="custom-title"
      className="relative isolate overflow-hidden border-b border-border pt-[clamp(64px,5.4vw,92px)] pb-[clamp(88px,7.5vw,136px)] text-center max-[1120px]:pt-16 max-[1120px]:pb-[92px] max-[740px]:flex max-[740px]:flex-col max-[740px]:pt-12 max-[740px]:pb-0"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_43%_88%_at_2%_86%,color-mix(in_srgb,var(--color-brand-blue)_15%,transparent),transparent),radial-gradient(ellipse_43%_82%_at_97%_76%,color-mix(in_srgb,var(--color-accent-magenta)_10%,transparent),transparent),radial-gradient(ellipse_68%_34%_at_52%_107%,color-mix(in_srgb,var(--color-brand-purple)_11%,transparent),transparent)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--text-muted)_.9px,transparent_1.1px)] [background-size:18px_18px] opacity-30 [mask-composite:intersect] [mask-image:linear-gradient(transparent_2%,black_56%,transparent_106%),linear-gradient(90deg,black_9%,transparent_39%,transparent_61%,black_91%)] max-[740px]:[mask-image:linear-gradient(transparent_15%,black)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[min(100%,1580px)] -translate-x-1/2 max-[940px]:w-[101%] max-[740px]:relative max-[740px]:inset-0 max-[740px]:order-2 max-[740px]:mx-auto max-[740px]:mt-2.5 max-[740px]:aspect-[1.84] max-[740px]:w-[min(100%,510px)] max-[740px]:translate-x-0 rtl:-scale-x-100"
      >
        <SideArt id="incoming" modelRef={a} />
        <SideArt id="outgoing" modelRef={b} />
      </div>
      <div className="pointer-events-none relative z-[2] m-auto w-fit max-[740px]:w-[91%] [&>*]:pointer-events-auto">
        <Badge className="mx-auto gap-2 bg-popover px-[15px] py-[7px] text-sm font-semibold before:hidden max-[740px]:px-[13px] max-[740px]:py-1.5 max-[740px]:text-[13px]">
          <PIcon name="tune" className="size-4 text-(--color-brand-purple)" />
          {t("eyebrow")}
        </Badge>
        <h1
          id="custom-title"
          className="mx-auto my-6 text-[min(7.15vw,111px)] leading-none font-medium tracking-[-0.065em] max-[940px]:text-[7.65vw] max-[740px]:my-5 max-[740px]:text-[clamp(42px,11.2vw,72px)]"
        >
          {t("titleA")}
          <br />
          <em className={cn(gradientText, "inline-block pb-[.09em] -mb-[.09em]")}>{t("titleB")}</em>
        </h1>
        <p className="mx-auto max-w-[min(43vw,560px)] text-[clamp(18px,1.55vw,22px)] leading-[1.47] text-balance max-[1120px]:max-w-[46vw] max-[940px]:max-w-[51vw] max-[740px]:max-w-[455px] max-[740px]:text-[17px]">
          {t("lead")}
        </p>
        <div className="mt-[30px] flex items-center justify-center gap-3 max-[740px]:mt-6">
          <Button asChild>
            <a href="#agent">
              {t("start")}
              <PIcon name="right" />
            </a>
          </Button>
          <Button variant="outline" onClick={onWatch}>
            <PIcon name="play" className="size-3.5" />
            {t("watch")}
          </Button>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label={paused ? t("resume") : t("pause")}
        onClick={() => setPaused((p) => !p)}
        className="absolute end-[2.5%] bottom-[22px] z-[3] bg-popover text-xs motion-reduce:hidden max-[740px]:bottom-2.5"
      >
        <PIcon name={paused ? "play" : "pause"} className="size-3" />
      </Button>
    </section>
  );
}
