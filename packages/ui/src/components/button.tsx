import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-all outline-none hover:-translate-y-0.5 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground dark:hover:bg-(--primary-hover)",
        outline:
          "gap-[9px] border border-input bg-background text-foreground shadow-[0_2px_3px_rgb(22_24_55/0.03)] hover:bg-secondary hover:text-foreground dark:border-(--color-navy-600) dark:bg-popover dark:shadow-none dark:hover:bg-(--color-navy-700) [&_i]:w-4",
        ghost: "hover:bg-secondary hover:text-foreground",
        /** Quiet filled button, such as the header's icon buttons. */
        secondary:
          "bg-secondary text-secondary-foreground hover:translate-y-0 hover:bg-secondary hover:text-brand dark:hover:bg-(--color-navy-700) dark:hover:text-foreground",
        link: "rounded-none text-brand underline-offset-4 hover:translate-y-0 hover:underline",
      },
      size: {
        default:
          "h-[54px] px-[25px] max-[560px]:h-12 max-[560px]:gap-[7px] max-[560px]:px-[17px] max-[560px]:text-sm",
        sm: "h-[42px] gap-[9px] px-[19px] max-[560px]:h-12 max-[560px]:gap-[7px] max-[560px]:px-[17px] max-[560px]:text-sm",
        icon: "size-[39px] p-0",
        "icon-lg": "size-[42px] p-0 max-[560px]:size-[39px]",
        "icon-sm": "size-9 p-0 max-[740px]:size-[31px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
