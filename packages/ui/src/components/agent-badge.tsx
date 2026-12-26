import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** An agent named in a list or a header: artwork, name and team. */
function AgentBadge({
  className,
  image,
  name,
  team,
  ...props
}: React.ComponentProps<"div"> & {
  image: string;
  name: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div
      data-slot="agent-badge"
      className={cn(
        "flex w-fit max-w-full items-center gap-[15px] rounded-[22px] border border-border bg-background p-[15px] pe-6 max-[580px]:gap-2.5 max-[580px]:p-3",
        className,
      )}
      {...props}
    >
      <img src={image} alt="" className="w-16 shrink-0 max-[580px]:w-11" />
      <div className="min-w-0">
        <b className="block font-heading text-[19px] font-[660] tracking-[-0.035em]">{name}</b>
        <span className="text-sm text-muted-foreground">{team}</span>
      </div>
    </div>
  );
}

export { AgentBadge };
