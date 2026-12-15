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
        pill: "rounded-full max-[560px]:text-xs border border-border bg-background py-1.5 pr-3 pl-[15px] shadow-[0_2px_5px_rgb(22_24_55/0.02)] before:size-[7px] before:rounded-full before:bg-(--color-brand-purple) before:shadow-[0_0_0_4px_var(--border)] before:content-['']",
        /** Section eyebrow with a small brand square. */
        eyebrow:
          "mb-[18px] flex w-full justify-start gap-[9px] text-sm before:size-[9px] before:rounded-[3px] before:bg-(--color-brand-purple) before:content-['']",
      },
    },
    defaultVariants: {
      variant: "pill",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
