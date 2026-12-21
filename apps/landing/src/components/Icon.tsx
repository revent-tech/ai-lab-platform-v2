import { cn } from "@repo/ui/lib/utils";
import type { IconName } from "../data";
import { base } from "./icon/paths.ts";
import { Svg } from "./icon/Svg.tsx";

/** Icon wrapped in an `<i>` box, so its size can be set independently of the SVG. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <i className={cn(base, className)}>
      <Svg name={name} />
    </i>
  );
}
