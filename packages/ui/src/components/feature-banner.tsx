import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** A wide strip that introduces one agent, washed in its color (`--agent-accent`). */
function FeatureBanner({
  className,
  image,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  image: string;
  title: React.ReactNode;
  description: React.ReactNode;
}) {
  return (
    <div
      data-slot="feature-banner"
      className={cn(
        "flex items-center justify-between gap-6 rounded-3xl bg-[linear-gradient(110deg,var(--background),color-mix(in_srgb,var(--agent-accent,var(--color-brand-purple))_15%,var(--background)))] p-6 max-[580px]:flex-col-reverse",
        className,
      )}
      {...props}
    >
      <div>
        <h3 className="m-0 text-[26px] leading-tight tracking-[-0.045em]">{title}</h3>
        <p className="mt-2.5 mb-[18px] text-base text-muted-foreground">{description}</p>
        {children}
      </div>
      <img src={image} alt="" className="w-[30%] max-w-[220px] max-[580px]:w-[130px]" />
    </div>
  );
}

export { FeatureBanner };
