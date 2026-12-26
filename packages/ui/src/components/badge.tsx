import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-2.5 whitespace-nowrap text-[13px] font-medium",
  {
    variants: {
      variant: {
        /** Pill with a status dot, used for announcements. */
        pill: "rounded-full max-[560px]:text-xs border border-border bg-background py-1.5 ps-[15px] pe-3 shadow-[0_2px_5px_rgb(22_24_55/0.02)] before:size-[7px] before:rounded-full before:bg-(--color-brand-purple) before:shadow-[0_0_0_4px_var(--border)] before:content-['']",
        /** Section eyebrow with a small brand square. */
        eyebrow:
          "mb-[18px] flex w-full justify-start gap-[9px] text-sm before:size-[9px] before:rounded-[3px] before:bg-(--color-brand-purple) before:content-['']",
        /** State of a record, colored by `tone`. */
        status:
          "gap-[7px] rounded-full bg-[color-mix(in_srgb,currentColor_9%,var(--background))] px-[11px] py-[5px] font-semibold before:size-[7px] before:rounded-full before:bg-current before:content-['']",
        /** Category, tinted with `--agent-accent` where an agent sets it. */
        tag: "gap-[9px] rounded-full bg-[color-mix(in_srgb,var(--agent-accent,var(--color-brand-purple))_15%,var(--background))] px-3.5 py-[7px] text-sm font-semibold before:size-[9px] before:rounded-full before:bg-(--agent-accent,var(--color-brand-purple)) before:content-['']",
        /** Plain fact, such as a language. */
        chip: "rounded-full bg-secondary px-3.5 py-[7px] text-sm",
      },
      /** Used by the `status` variant only. */
      tone: {
        neutral: "",
        success: "",
        warning: "",
        error: "",
      },
    },
    compoundVariants: [
      { variant: "status", tone: "neutral", className: "text-info" },
      { variant: "status", tone: "success", className: "text-success" },
      { variant: "status", tone: "warning", className: "text-warning" },
      { variant: "status", tone: "error", className: "text-error" },
    ],
    defaultVariants: {
      variant: "pill",
      tone: "neutral",
    },
  },
);

function Badge({
  className,
  variant,
  tone,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, tone }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
