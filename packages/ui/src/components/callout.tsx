import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** A campaign line set large, with a bar in the agent's color (`--agent-accent`) on top. */
function Callout({
  className,
  eyebrow,
  title,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
}) {
  return (
    <div
      data-slot="callout"
      className={cn(
        "rounded-[22px] border border-border bg-background p-8 shadow-[inset_0_5px_var(--agent-accent,var(--color-brand-purple))]",
        className,
      )}
      {...props}
    >
      {eyebrow && <span className="text-sm text-muted-foreground">{eyebrow}</span>}
      <h3 className="mt-3 mb-[18px] text-[26px] leading-tight tracking-[-0.045em]">{title}</h3>
      <div className="text-muted-foreground">{children}</div>
    </div>
  );
}

export { Callout };
