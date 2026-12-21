import type { GuideSlug } from "@/data.ts";
import { playTracks } from "@/components/scene-timing.ts";

type Scene = GuideSlug;

// All tracks share one clock. Their final state is also the static, reduced-motion layout.
export function animateScene(root: HTMLElement, scene: Scene, rtl: boolean) {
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
