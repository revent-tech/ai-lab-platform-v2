import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** An agent's artwork on a plate tinted with `--agent-accent`, its name, its job and an action. */
function AgentCard({
  className,
  image,
  name,
  description,
  children,
  ...props
}: React.ComponentProps<"article"> & {
  image: string;
  name: React.ReactNode;
  description: React.ReactNode;
}) {
  return (
    <article
      data-slot="agent-card"
      className={cn(
        "grid max-w-[380px] gap-4 rounded-[22px] border border-border bg-background p-6 max-[580px]:p-3.5",
        className,
      )}
      {...props}
    >
      <div className="grid place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--agent-accent,var(--color-brand-purple))_15%,var(--background))] p-4">
        <img src={image} alt="" className="w-[154px] max-[580px]:w-[130px]" />
      </div>
      <h3 className="m-0 text-[26px] leading-tight tracking-[-0.045em]">{name}</h3>
      <p className="m-0 text-base text-muted-foreground">{description}</p>
      {children && <div>{children}</div>}
    </article>
  );
}

export { AgentCard };
