import { cn } from "@repo/ui/lib/utils";
import type { ReactNode } from "react";
import { anchor, block, wrap } from "@/lib/layout.ts";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(wrap, block, anchor, className)}>
      {children}
    </section>
  );
}
