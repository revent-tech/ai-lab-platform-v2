import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { Icon } from "@/components/Icon.tsx";
import type { GuideSlug } from "@/data.ts";
import { sheet, type Walkthrough } from "@/components/MotionParts.tsx";
import { scenes } from "@/components/agent-scenes/scenes.ts";
import { animateScene } from "./animate-scene.ts";
import { Pipeline } from "./Pipeline.tsx";
import { Brief } from "./Brief.tsx";
import { Review } from "./Review.tsx";

type Scene = GuideSlug;
type MotionState = "playing" | "paused" | "complete";

export function GuideMotion({ scene, select }: { scene: Scene } & Walkthrough) {
  const t = useTranslations("motion");
  const Graphic =
    scene === "sales-officer"
      ? Pipeline
      : scene === "ceo-brain"
        ? Brief
        : scene === "contract-sentinel"
          ? Review
          : scenes[scene];
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const tracks = useRef<Animation[]>([]);
  const [state, setState] = useState<MotionState>("complete");
  useEffect(() => {
    const node = root.current;
    if (!node || !Element.prototype.animate) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = animateScene(node, scene, locale === "ar");
    tracks.current = animations;
    const last = animations.reduce((a, b) =>
      Number(a.effect?.getComputedTiming().endTime) > Number(b.effect?.getComputedTiming().endTime)
        ? a
        : b,
    );
    last.onfinish = () => setState("complete");
    const reduce = () => {
      if (media.matches) {
        animations.forEach((a) => a.finish());
        setState("complete");
      }
    };
    setState("playing");
    reduce();
    media.addEventListener("change", reduce);
    return () => {
      media.removeEventListener("change", reduce);
      last.onfinish = null;
      animations.forEach((a) => a.cancel());
    };
  }, [scene, locale]);
  function toggle() {
    const playing = state === "playing";
    tracks.current.forEach((a) => {
      // A finished track would restart on play and fall out of sync with the others.
      if (state !== "complete" && a.playState === "finished") return;
      if (playing) a.pause();
      else {
        if (state === "complete") a.currentTime = 0;
        a.play();
      }
    });
    setState(playing ? "paused" : "playing");
  }
  const action = state === "playing" ? "pause" : state === "paused" ? "resume" : "replay";
  return (
    <div
      ref={root}
      onFocus={(event) => {
        if (event.target.matches("a:focus-visible") && state !== "complete") {
          tracks.current.forEach((a) => a.finish());
          setState("complete");
        }
      }}
      className="absolute inset-0 text-[2.8cqw] leading-[1.4]"
    >
      <Graphic select={select} />
      <button
        type="button"
        onClick={toggle}
        aria-label={t(action)}
        title={t(action)}
        className={cn(
          sheet,
          "absolute end-[4%] bottom-[3%] z-20 grid size-[8cqw] min-h-9 min-w-9 place-items-center rounded-full text-[3cqw] hover:scale-105",
        )}
      >
        <Icon name={action === "pause" ? "pause" : action === "resume" ? "play" : "history"} />
      </button>
    </div>
  );
}
