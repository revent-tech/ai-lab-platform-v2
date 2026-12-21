import { Button } from "@repo/ui/components/button";
import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { usePoses } from "@/components/marketing/poses.ts";
import { gradientText } from "@/lib/layout.ts";
import { PIcon } from "@/components/marketing/icons.tsx";
import { SideArt } from "./SideArt.tsx";

const SHEETS = ["/media/partners-frames-0.webp", "/media/partners-frames-1.webp"];

export function Hero({ onWatch }: { onWatch: () => void }) {
  const t = useTranslations("partners");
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
      aria-labelledby="partners-title"
      className="relative isolate overflow-hidden border-b border-border pt-[clamp(64px,5.4vw,92px)] pb-[clamp(88px,7.5vw,136px)] text-center max-[740px]:flex max-[740px]:flex-col max-[740px]:pt-12 max-[740px]:pb-0 max-[1120px]:pt-16 max-[1120px]:pb-[92px] max-[740px]:max-[1120px]:pb-0"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_43%_88%_at_2%_86%,color-mix(in_srgb,var(--color-brand-purple)_15%,transparent),transparent),radial-gradient(ellipse_43%_82%_at_97%_76%,color-mix(in_srgb,var(--color-brand-teal)_13%,transparent),transparent),radial-gradient(ellipse_68%_34%_at_52%_107%,color-mix(in_srgb,var(--color-brand-blue)_11%,transparent),transparent)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--text-muted)_.9px,transparent_1.1px)] [background-size:18px_18px] opacity-30 [mask-composite:intersect] [mask-image:linear-gradient(transparent_2%,black_56%,transparent_106%),linear-gradient(90deg,black_9%,transparent_39%,transparent_61%,black_91%)] max-[740px]:[mask-image:linear-gradient(transparent_15%,black)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[min(100%,1580px)] -translate-x-1/2 max-[940px]:w-[101%] max-[740px]:relative max-[740px]:inset-0 max-[740px]:order-2 max-[740px]:mx-auto max-[740px]:mt-2.5 max-[740px]:aspect-[1.84] max-[740px]:w-[min(100%,510px)] max-[740px]:translate-x-0 rtl:-scale-x-100"
      >
        <SideArt id="partner" modelRef={a} />
        <SideArt id="lab" modelRef={b} />
      </div>
      <div className="pointer-events-none relative z-[2] m-auto w-fit max-[740px]:w-[91%] [&>*]:pointer-events-auto">
        <Badge className="mx-auto gap-2 bg-popover px-[15px] py-[7px] text-sm font-semibold before:hidden max-[740px]:px-[13px] max-[740px]:py-1.5 max-[740px]:text-[13px]">
          <PIcon name="link" className="size-4 text-(--color-brand-purple)" />
          {t("eyebrow")}
        </Badge>
        <h1
          id="partners-title"
          className="mx-auto my-6 text-[clamp(72px,7.55vw,118px)] leading-none font-medium tracking-[-0.065em] max-[940px]:text-[7.65vw] max-[740px]:my-5 max-[740px]:text-[clamp(46px,11.7vw,76px)]"
        >
          {t("titleA")}
          <br />
          <em dir="ltr" className={cn(gradientText, "inline-block pb-[.09em] -mb-[.09em]")}>
            {t("titleB")}
          </em>
        </h1>
        <p className="mx-auto max-w-[min(43vw,560px)] text-[clamp(18px,1.55vw,22px)] leading-[1.47] text-balance max-[1120px]:max-w-[46vw] max-[940px]:max-w-[51vw] max-[740px]:max-w-[450px] max-[740px]:text-[17px]">
          {t("lead")}
        </p>
        <div className="mt-8 flex items-center justify-center gap-3 max-[740px]:mt-6">
          <Button asChild>
            <a href="#apply">
              {t("become")}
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
        className="absolute end-[3%] bottom-[22px] z-[3] bg-popover text-xs motion-reduce:hidden max-[740px]:bottom-2.5"
      >
        <PIcon name={paused ? "play" : "pause"} className="size-3" />
      </Button>
    </section>
  );
}
