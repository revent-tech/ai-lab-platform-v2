import { cn } from "@repo/ui/lib/utils";

const paths = {
  tune: "M3 6h4m4 0h10M3 18h4m4 0h10M3 12h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  reset: "M3 5v6h6M3 11a9 9 0 1 1 2 7",
  down: "m6 9 6 6 6-6",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07L11.75 5M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07L12.25 19",
  cursor: "M3 2 21 10 13 13 10 21Z",
  shine: "M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
  company: "M3 21h18M5 21V3h10v18M15 10h5v11M8 7h.2m3.6 0h.2M8 11h.2m3.6 0h.2M9 21v-5h2v5",
  send: "M3 10 21 3 14 21l-3-8ZM11 13 21 3",
  wallet: "M20 8V6H5a2 2 0 0 1 0-4h12v4M3 4v15a2 2 0 0 0 2 2h15v-5m2-5h-5a2.5 2.5 0 0 0 0 5h5z",
  trend: "M2 18l7-7 4 4 9-10m-7 0h7v7",
  layers: "M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v5m0-9v.2",
  chat: "M5 18a9.5 9.5 0 1 1 5 3L3 22l2-4ZM8 12h.2m3.8 0h.2m3.8 0h.2",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  mail: "M2 5h20v14H2zM2 6l10 7L22 6",
  phone:
    "M6 2c1 0 2 0 2.4 1.6l1 4-2 2.5a16 16 0 0 0 6.6 6.6l2.5-2 4 1c1.5.4 1.5 1.5 1.5 2.5V20a2 2 0 0 1-2.4 2A20 20 0 0 1 2 4.4 2 2 0 0 1 4 2Z",
  plus: "M4 12h16M12 4v16",
  check: "m4 12 5 5 11-11",
  calendar: "M3 5h18v16H3zM3 10h18M7 3v4m10-4v4M8 15l2.5 2.5 5-5",
  up: "M5 19 19 5M6 5h13v13",
  right: "M4 12h16m-7-7 7 7-7 7",
  play: "M5 3 20 12 5 21Z",
  pause: "M6 4h4v16H6zm8 0h4v16h-4z",
} as const;

export type PartnerIconName = keyof typeof paths;

const filled = new Set<PartnerIconName>(["cursor", "shine", "play", "pause"]);
/** Arrows that follow the reading direction. */
const directional = new Set<PartnerIconName>(["right", "up"]);

/** Icon that fills the font size of its parent, as in the design. */
export function PIcon({ name, className }: { name: PartnerIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={filled.has(name) ? "currentColor" : "none"}
      stroke={name === "cursor" ? "white" : filled.has(name) ? "none" : "currentColor"}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "inline-flex size-[1.25em] flex-none",
        directional.has(name) && "rtl:-scale-x-100",
        className,
      )}
    >
      <path d={paths[name]} />
    </svg>
  );
}
