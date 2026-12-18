import type { ReactNode } from "react";
import { cn } from "@repo/ui/lib/utils";

export type Walkthrough = { select: (index: number) => void };

export const sheet =
  "rounded-[3.5cqw] border border-(--border-subtle) bg-(--surface-elevated) shadow-[0_2cqw_6cqw_color-mix(in_srgb,var(--color-navy-950)_12%,transparent)]";
export const accent = "text-(--color-brand-indigo) dark:text-(--color-accent-sky)";
export const soft = "bg-(--surface-card) dark:bg-(--surface-base)";
const jump =
  "transition-colors hover:text-foreground hover:ring-2 hover:ring-(--brand) focus-visible:ring-2 focus-visible:ring-(--brand)";

export function StepLink({
  index,
  select,
  children,
  className,
}: { index: number; children: ReactNode; className: string } & Walkthrough) {
  return (
    <a href="#workflow" onClick={() => select(index)} className={cn(jump, className)}>
      {children}
    </a>
  );
}
