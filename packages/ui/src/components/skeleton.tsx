import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/**
 * A placeholder bar; size it like the content it stands for. Hidden from screen readers, so put
 * `aria-busy` and a label on the region that is loading.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "h-3.5 animate-shimmer rounded-[8px] bg-[linear-gradient(100deg,var(--secondary)_20%,var(--border-default)_50%,var(--secondary)_80%)] bg-size-[240%_100%] motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
