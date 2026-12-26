import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** One large number and what it counts. */
function Metric({
  className,
  value,
  label,
  ...props
}: React.ComponentProps<"div"> & { value: React.ReactNode; label: React.ReactNode }) {
  return (
    <div
      data-slot="metric"
      className={cn("rounded-[22px] border border-border bg-background p-6", className)}
      {...props}
    >
      <b className="block font-heading text-[56px] leading-[1.15] font-[670] tracking-[-0.06em] tabular-nums">
        {value}
      </b>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

export { Metric };
