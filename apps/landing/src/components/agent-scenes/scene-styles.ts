import { cn } from "@repo/ui/lib/utils";
import { sheet, accent } from "@/components/MotionParts.tsx";

export const thin = "text-[2.55cqw] text-muted-foreground";
export const title = "text-[3.7cqw] font-bold leading-tight";
export const row = "flex items-center gap-[1.7cqw]";
export const between = "flex items-center justify-between gap-[1cqw]";
export const panel = cn(sheet, "absolute inset-x-[7%] top-[10%] p-[4cqw]");
export const strip = cn(sheet, row, "px-[3.5cqw] py-[2.7cqw] font-medium");
export const rule = "block h-[1.3cqw] rounded-full bg-(--border-default)";
export const fill =
  "block h-full origin-left rounded-full bg-(--color-brand-purple) rtl:origin-right";
export const iconBox = cn(
  accent,
  "grid size-[7cqw] shrink-0 place-items-center rounded-[2cqw] bg-secondary text-[3.5cqw]",
);
