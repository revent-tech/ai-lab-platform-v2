import { Progress as ProgressPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** How much of a task is done. Name it with `aria-label` or `aria-labelledby`. */
function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn("h-[13px] w-full overflow-hidden rounded-full bg-secondary", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="h-full rounded-full bg-info transition-[width] duration-300"
        style={{ width: `${((value ?? 0) / max) * 100}%` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
