import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** A raised panel: forms, contact details and similar blocks. */
function Card({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card"
      className={cn(
        "rounded-[28px] border border-border bg-popover text-popover-foreground shadow-[0_22px_50px_rgb(22_24_55/.07)] max-[740px]:rounded-[22px]",
        className,
      )}
      {...props}
    />
  );
}

export { Card };
