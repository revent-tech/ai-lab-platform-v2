import { cn } from "@repo/ui/lib/utils";
import type { IconName } from "../data";

const paths: Record<IconName, string> = {
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  pages: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4",
  shield: "M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6",
  history: "M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v6l4 2",
  right: "M4 12h16m-7-7 7 7-7 7",
  left: "M20 12H4m7-7-7 7 7 7",
  up: "M5 19 19 5M6 5h13v13",
  next: "M9 6l6 6-6 6",
  down: "M5 9l7 7 7-7",
  close: "M5 5l14 14M5 19 19 5",
  play: "M5 3 20 12 5 21Z",
  pause: "M6 5h3v14H6zM15 5h3v14h-3z",
  check: "M4 12l5 5L20 6",
  growth: "M2 18l8-8 4 4 8-9m-7 0h7v7",
  sales: "M3 20v-5m6 5V9m6 11V4m6 16V12",
  hr: "M2 20v-2a5 5 0 015-5h4a5 5 0 015 5v2M9 10a3.5 3.5 0 110-7 3.5 3.5 0 010 7M16 3q7 3.5 0 7m2 4q4 1 4 6",
  exec: "M3 19h18M4 16 2 5l6 5 4-7 4 7 6-5-2 11z",
  support: "M3 15v-4a9 9 0 0118 0v6q0 5-8 5M3 11h4v7H3zM21 11h-4v7h4z",
  search: "M17 10a7 7 0 11-14 0 7 7 0 0114 0zm-2 5 6 6",
  pulse: "M1 12h5l4-9 4 18 4-9h5",
  sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  clock: "M22 12a10 10 0 11-20 0 10 10 0 0120 0M12 6v6l4 2",
  calendar: "M3 5h18v16H3zM3 10h18M7 3v4m10-4v4",
  printer: "M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM17 11h1",
};

const filled = new Set<IconName>(["play", "pause"]);

/** Icons that point along the reading direction, so they flip in right-to-left pages. */
const directional = new Set<IconName>(["right", "left", "up", "next"]);

const base = "inline-flex size-[1.2em] align-middle";

/** Bare SVG, sized by the surrounding element. */
export function Svg({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={filled.has(name) ? "currentColor" : "none"}
      className={cn(base, directional.has(name) && "rtl:-scale-x-100", className)}
    >
      <path d={paths[name]} />
    </svg>
  );
}

/** Icon wrapped in an `<i>` box, so its size can be set independently of the SVG. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <i className={cn(base, className)}>
      <Svg name={name} />
    </i>
  );
}
