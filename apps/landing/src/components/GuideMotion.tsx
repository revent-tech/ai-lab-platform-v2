import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { Icon } from "./Icon";
import { guideArt } from "../lib/guide-art";
import type { GuideSlug, IconName } from "../data";

import { sheet, accent, soft, StepLink, type Walkthrough } from "./MotionParts";
import { scenes } from "./AgentScenes";
import { playTracks } from "./scene-timing";
type Scene = GuideSlug;
type MotionState = "playing" | "paused" | "complete";

// All tracks share one clock. Their final state is also the static, reduced-motion layout.
function animateScene(root: HTMLElement, scene: Scene, rtl: boolean) {
  const tracks: Animation[] = [];
  function track(key: string, frames: Keyframe[], duration: number, delay = 0) {
    root.querySelectorAll<HTMLElement>(`[data-motion="${key}"]`).forEach((node) => {
      tracks.push(node.animate(frames, { duration, delay, fill: "both", easing: "linear" }));
    });
  }
  function reveal(key: string, delay: number, distance = 12) {
    track(
      key,
      [
        { opacity: 0, transform: `translateY(${distance}px)`, easing: "ease-out" },
        { opacity: 1, transform: "none" },
      ],
      550,
      delay,
    );
  }
  if (scene === "sales-officer") {
    const dir = rtl ? -1 : 1;
    const move = (lane: number, lift = 0) =>
      `translate(${dir * lane * 100}%,${lift}%) rotate(${lift * dir * 0.22}deg)`;
    const ease = "cubic-bezier(.22,.75,.2,1)";
    track(
      "deal",
      [
        { transform: move(-2), offset: 0 },
        { transform: move(-2), offset: 0.19, easing: ease },
        { transform: move(-1.5, -12), offset: 0.26, easing: ease },
        { transform: move(-1), offset: 0.36 },
        { transform: move(-1), offset: 0.58, easing: ease },
        { transform: move(-0.5, -12), offset: 0.65, easing: ease },
        { transform: move(0), offset: 0.75 },
        { transform: move(0), offset: 1 },
      ],
      8000,
    );
    track(
      "route",
      [
        { transform: "scaleX(0)", offset: 0 },
        { transform: "scaleX(0)", offset: 0.19 },
        { transform: "scaleX(.5)", offset: 0.36 },
        { transform: "scaleX(.5)", offset: 0.58 },
        { transform: "scaleX(1)", offset: 0.75 },
        { transform: "scaleX(1)", offset: 1 },
      ],
      8000,
    );
    reveal("review", 5800);
  } else if (scene === "ceo-brain") {
    for (let i = 0; i < 3; i++) {
      const delay = i * 1500;
      track(
        "source" + i,
        [
          { opacity: 0, transform: `translateX(${rtl ? 10 : -10}px) scale(.9)` },
          { opacity: 1, transform: "none" },
        ],
        500,
        delay,
      );
      track(
        "pulse" + i,
        [
          { strokeDashoffset: 1.12, opacity: 0 },
          { strokeDashoffset: 1, opacity: 1, offset: 0.15 },
          { strokeDashoffset: 0, opacity: 1, offset: 0.85 },
          { strokeDashoffset: -0.13, opacity: 0 },
        ],
        1150,
        delay + 300,
      );
      reveal("line" + i, delay + 1200, 16);
    }
    track(
      "brain",
      Array.from({ length: 7 }, (_, i) => ({
        transform: i % 2 ? "scale(1.1) rotate(7deg)" : "scale(1)",
      })),
      4500,
      350,
    );
    reveal("assembled", 4800);
  } else if (scene === "contract-sentinel") {
    track(
      "scanner",
      [
        { top: "8%", opacity: 0 },
        { top: "14%", opacity: 1, offset: 0.09 },
        { top: "50%", offset: 0.42 },
        { top: "50%", offset: 0.56 },
        { top: "87%", opacity: 1, offset: 0.94 },
        { top: "92%", opacity: 0 },
      ],
      5300,
    );
    for (const [key, delay] of [
      ["renew", 1900],
      ["notice", 5100],
    ] as const) {
      track(key, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 650, delay);
    }
    reveal("clause", 2400);
    reveal("finding", 4650, 22);
  } else return playTracks(root, rtl);
  return tracks;
}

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

function Pipeline({ select }: Walkthrough) {
  const t = useTranslations("motion.sales");
  const [lead, review, proposal] = guideArt["sales-officer"].steps;
  const lanes = [
    { key: "lead", index: lead },
    { key: "proposal", index: proposal },
    { key: "review", index: review },
  ] as const;
  return (
    <div className={cn(sheet, "absolute inset-x-[4%] top-[10%] h-[73%] overflow-hidden")}>
      <div className="flex h-[22%] items-center justify-between px-[4cqw]">
        <strong className="flex items-center gap-[1.6cqw] text-[3.55cqw]">
          <Icon name="sales" className={accent} />
          {t("title")}
        </strong>
        <span className="text-[2.6cqw] text-muted-foreground">{t("period")}</span>
      </div>
      <div className="relative mx-[2cqw] grid h-[58%] grid-cols-3">
        {lanes.map(({ key, index }) => (
          <StepLink
            key={key}
            index={index}
            select={select}
            className={cn(soft, "mx-[.55cqw] rounded-[2cqw] pt-[2cqw] text-center font-medium")}
          >
            {t(key)}
            <span
              aria-hidden="true"
              className="mx-[1.6cqw] mt-[8.4cqw] grid h-[18cqw] place-items-center rounded-[2cqw] border border-dashed border-(--border-strong) text-[4cqw] text-muted-foreground"
            >
              <Icon name={key === "lead" ? "hr" : key === "review" ? "shield" : "pages"} />
            </span>
          </StepLink>
        ))}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[16.66%] top-[25%] h-[.6cqw] bg-(--border-default)"
        >
          <div
            data-motion="route"
            className="h-full origin-left bg-(--color-brand-purple) rtl:origin-right"
          />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ insetInlineStart: i * 50 + "%" }}
              className="absolute top-1/2 size-[2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-brand-purple) rtl:translate-x-1/2"
            />
          ))}
        </div>
        <div
          data-motion="deal"
          className="pointer-events-none absolute end-0 top-[36%] w-1/3 px-[1.1cqw]"
        >
          <div
            className={cn(
              sheet,
              "min-h-[21cqw] rounded-[2.3cqw] border-(--color-brand-purple) p-[2cqw]",
            )}
          >
            <img src="/media/2-160.webp" alt="" className="mb-[.9cqw] size-[6cqw]" />
            <div className="text-[2.55cqw] font-medium">{t("client")}</div>
            <bdi className="text-[3.4cqw] font-bold">{t("value")}</bdi>
          </div>
        </div>
      </div>
      <div className="flex h-[20%] items-center justify-between gap-[1cqw] px-[3.5cqw] text-[2.6cqw]">
        <span>{t("deal")}</span>
        <span
          data-motion="review"
          className="flex items-center gap-[1cqw] rounded-full bg-secondary px-[2cqw] py-[1cqw] font-medium"
        >
          <Icon name="clock" />
          {t("pending")}
        </span>
      </div>
    </div>
  );
}

function Brief({ select }: Walkthrough) {
  const t = useTranslations("motion.brief");
  const [capture, priorities, ask] = guideArt["ceo-brain"].steps;
  const icons: IconName[] = ["calendar", "pages", "history"];
  return (
    <>
      <svg
        viewBox="0 0 100 92"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full rtl:-scale-x-100"
      >
        {["M17 16 C17 29 50 18 50 37", "M50 16 V37", "M83 16 C83 29 50 18 50 37"].map((d, i) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke="var(--border-strong)" strokeWidth=".32" />
            <path
              data-motion={"pulse" + i}
              d={d}
              pathLength="1"
              strokeDasharray=".12 1"
              stroke="var(--color-brand-teal)"
              strokeWidth=".95"
              opacity="0"
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-[3%] top-[8%] grid grid-cols-3 gap-[4%]">
        {(["calendar", "notes", "email"] as const).map((label, i) => (
          <span
            key={label}
            data-motion={"source" + i}
            className={cn(
              sheet,
              "flex items-center justify-center gap-[1.3cqw] rounded-full py-[2cqw] font-medium",
            )}
          >
            <Icon className={accent} name={icons[i]!} />
            {t(label)}
          </span>
        ))}
      </div>
      <img
        data-motion="brain"
        src="/media/1-320.webp"
        alt=""
        className="absolute inset-x-[39%] top-[20%] z-10 w-[22%] drop-shadow-lg"
      />
      <div
        className={cn(
          sheet,
          "absolute inset-x-[10%] top-[37%] flex flex-col px-[4cqw] pt-[6.5cqw] pb-[2cqw]",
        )}
      >
        <div className="mb-[1.6cqw] flex items-center justify-between">
          <strong className="text-[3.8cqw]">{t("title")}</strong>
          <span
            data-motion="assembled"
            className="flex items-center gap-[.8cqw] text-[2.45cqw] text-muted-foreground"
          >
            <Icon name="check" />
            {t("ready")}
          </span>
        </div>
        {(
          [
            { key: "meeting", index: priorities, n: 0 },
            { key: "notesLine", index: capture, n: 1 },
            { key: "quote", index: ask, n: 2 },
          ] as const
        ).map(({ key, index, n }) => (
          <div
            key={key}
            data-motion={"line" + n}

            className="border-t border-(--border-subtle)"
          >
            <StepLink
              select={select}
              index={index}
              className="flex h-[8.7cqw] items-center gap-[2cqw] rounded-lg px-[.8cqw]"
            >
              <Icon name={icons[n]!} className={accent} />
              <span className="font-medium">{t(key)}</span>
              <Icon name="next" className="ms-auto size-[2.6cqw]" />
            </StepLink>
          </div>
        ))}
      </div>
    </>
  );
}

function Review({ select }: Walkthrough) {
  const t = useTranslations("motion.contract");
  const [findings, coverage, ask] = guideArt["contract-sentinel"].steps;
  return (
    <>
      <div
        className={cn(sheet, "absolute start-[9%] top-[9%] h-[75%] w-[69%] -rotate-3 rtl:rotate-3")}
      />
      <div className={cn(sheet, "absolute start-[12%] top-[8%] h-[75%] w-[70%] p-[5cqw]")}>
        <div className="flex items-center gap-[1.4cqw] text-[2.4cqw] text-muted-foreground">
          <Icon name="pages" />
          {t("file")}
        </div>
        <strong className="mt-[2cqw] block text-[4cqw]">{t("title")}</strong>
        <div aria-hidden="true" className="my-[3cqw] grid gap-[1.25cqw]">
          {["100%", "85%", "92%"].map((w) => (
            <span
              key={w}
              className="h-[1cqw] rounded-full bg-(--border-default)"
              style={{ width: w }}
            />
          ))}
        </div>
        <StepLink
          index={findings}
          select={select}
          className="relative block w-fit rounded-md px-[1cqw] py-[.6cqw] font-bold"
        >
          <span
            data-motion="renew"
            className="absolute inset-0 origin-left rounded-md bg-(--color-accent-amber) opacity-25 rtl:origin-right"
          />
          {t("clause")}
        </StepLink>
        <div className="mt-[1.4cqw] max-w-[83%] leading-[1.65]">{t("terms")}</div>
        <div
          aria-hidden="true"
          className="mt-[3cqw] h-[1cqw] w-3/5 rounded-full bg-(--border-default)"
        />
        <span
          data-motion="scanner"
          className="pointer-events-none absolute inset-x-[-3%] z-10 h-[3cqw] rounded-full bg-[linear-gradient(to_right,var(--color-brand-purple),transparent_8%,transparent_92%,var(--color-brand-purple))] bg-[color-mix(in_srgb,var(--color-brand-purple)_15%,transparent)] opacity-0 blur-[.3cqw]"
        />
      </div>
      <div data-motion="clause" className="absolute end-[4%] top-[18%] focus-within:opacity-100!">
        <StepLink
          select={select}
          index={coverage}
          className={cn(
            sheet,
            "flex items-center gap-[1.2cqw] rounded-full px-[2.6cqw] py-[1.7cqw] font-medium",
          )}
        >
          <Icon name="shield" className={accent} />
          {t("check")}
        </StepLink>
      </div>
      <div data-motion="finding" className="absolute end-[6%] top-[60%] w-[61%]">
        <StepLink select={select} index={ask} className={cn(sheet, "block px-[3cqw] py-[2.5cqw]")}>
          <strong className="flex items-center justify-between gap-1 text-[3cqw]">
            {t("finding")}
            <Icon name="up" className={accent} />
          </strong>
          <span className="mt-[1cqw] flex justify-between text-[2.6cqw]">
            <span>{t("agreement")}</span>
            <span>{t("policy")}</span>
          </span>
          <span className="mt-[1.6cqw] block h-[1.1cqw] overflow-hidden rounded-full bg-(--border-default)">
            <span
              data-motion="notice"
              className="block h-full w-1/2 origin-left bg-(--color-accent-amber) rtl:origin-right"
            />
          </span>
        </StepLink>
      </div>
    </>
  );
}
