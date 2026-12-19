import { Toggle as TogglePrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** A two-state button, such as one choice among several that can all be on. */
function Toggle({ className, ...props }: React.ComponentProps<typeof TogglePrimitive.Root>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(
        "flex min-h-[55px] cursor-pointer items-center gap-2.5 rounded-[14px] border border-input px-4 py-3 text-start font-medium outline-none transition-colors hover:border-(--link) hover:bg-secondary hover:text-brand focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=on]:border-(--link) data-[state=on]:bg-secondary data-[state=on]:text-brand",
        className,
      )}
      {...props}
    />
  );
}

export { Toggle };
