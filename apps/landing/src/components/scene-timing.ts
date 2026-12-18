// Timings live on the animated parts. A finished track always matches the static layout.
const effects = {
  rise: [
    { opacity: 0, transform: "translateY(12px)" },
    { opacity: 1, transform: "none" },
  ],
  pop: [
    { opacity: 0, transform: "scale(.65)" },
    { opacity: 1, transform: "scale(1.07)", offset: 0.72 },
    { transform: "none" },
  ],
  grow: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
  replace: [
    { opacity: 1 },
    { opacity: 1, offset: 0.7 },
    { opacity: 0, transform: "translateY(-5px)" },
  ],
  draw: [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
  turn: [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }],
  slide: [
    { opacity: 0, transform: "translateX(-25%)" },
    { opacity: 1, transform: "none" },
  ],
  page: [
    { transform: "translateY(22%) rotate(5deg)", opacity: 0.2 },
    { transform: "none", opacity: 1 },
  ],
  type: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
  dots: [
    { opacity: 0 },
    { opacity: 1, offset: 0.12 },
    { opacity: 0.3, offset: 0.35 },
    { opacity: 1, offset: 0.52 },
    { opacity: 0.4, offset: 0.72 },
    { opacity: 1, offset: 0.84 },
    { opacity: 0 },
  ],
  expand: [{ strokeDasharray: "0 100" }, { strokeDasharray: "20 80" }],
  focus: [
    { transform: "translateY(-100%)", opacity: 0 },
    { transform: "none", opacity: 1 },
  ],
} satisfies Record<string, Keyframe[]>;
type Effect = keyof typeof effects;
export function cue(effect: Effect, start: number, ms = 600) {
  return { "data-effect": effect, "data-start": start, "data-duration": ms };
}
export function playTracks(root: HTMLElement, rtl: boolean) {
  return Array.from(root.querySelectorAll<HTMLElement | SVGElement>("[data-effect]"), (node) => {
    const key = node.dataset.effect as Effect;
    const frames =
      rtl && key === "type"
        ? [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)" }]
        : rtl && key === "slide"
          ? [
              { opacity: 0, transform: "translateX(25%)" },
              { opacity: 1, transform: "none" },
            ]
          : effects[key];
    return node.animate(frames, {
      duration: Number(node.dataset.duration),
      delay: Number(node.dataset.start),
      fill: "both",
      easing:
        key === "type"
          ? "steps(22,end)"
          : key === "turn" || key === "dots"
            ? "linear"
            : "cubic-bezier(.22,.75,.25,1)",
    });
  });
}
