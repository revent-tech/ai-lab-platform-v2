import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** What a list shows before it has anything in it: artwork, a line of help and one action. */
function EmptyState({
  className,
  image,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** URL of an agent's artwork. */
  image?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn("grid justify-items-center gap-2 p-2 text-center", className)}
      {...props}
    >
      {image && <img src={image} alt="" className="w-[76px]" />}
      <h3 className="m-0 text-xl leading-tight">{title}</h3>
      {description && <p className="m-0 text-[15px] text-muted-foreground">{description}</p>}
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

export { EmptyState };
