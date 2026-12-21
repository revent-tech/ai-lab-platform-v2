import { cn } from "@repo/ui/lib/utils";
import type { IconName } from "@/data.ts";
import { base, directional, filled, paths } from "./paths.ts";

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
