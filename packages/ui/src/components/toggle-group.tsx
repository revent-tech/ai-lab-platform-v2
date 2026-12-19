import { cva, type VariantProps } from "class-variance-authority";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

const toggleGroupVariants = cva("", {
  variants: {
    variant: {
      /** Separate outlined pills, for filters. */
      chip: "flex flex-wrap items-center gap-2",
      /** One rounded track with the chosen option raised, for a billing switch. */
      segmented:
        "inline-flex items-center rounded-[40px] border border-(--border-default) bg-(--surface-card) p-[5px] dark:bg-(--color-navy-850)",
    },
  },
  defaultVariants: { variant: "chip" },
});

const itemVariants = cva(
  "cursor-pointer text-[15px] outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 max-[560px]:text-sm",
  {
    variants: {
      variant: {
        chip: "rounded-[30px] border border-input px-[17px] py-2 hover:bg-primary hover:text-primary-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground max-[560px]:px-3 max-[560px]:py-[7px]",
        segmented:
          "flex h-[42px] items-center justify-center gap-2.5 rounded-[30px] px-[19px] font-medium text-muted-foreground first:px-[26px] hover:text-foreground data-[state=on]:bg-(--surface-elevated) data-[state=on]:text-foreground data-[state=on]:shadow-[0_1px_6px_color-mix(in_srgb,var(--color-navy-850)_14%,transparent)] dark:data-[state=on]:bg-(--surface-card) max-[540px]:gap-1.5 max-[540px]:px-3 max-[540px]:first:px-3",
      },
    },
    defaultVariants: { variant: "chip" },
  },
);

type Variant = NonNullable<VariantProps<typeof toggleGroupVariants>["variant"]>;
const VariantContext = React.createContext<Variant>("chip");

/** Single choice from a few options. `onValueChange` also fires with "" when the chosen one is pressed again. */
function ToggleGroup({
  className,
  variant = "chip",
  ...props
}: Omit<ToggleGroupPrimitive.ToggleGroupSingleProps, "type"> & {
  variant?: Variant;
}) {
  return (
    <VariantContext.Provider value={variant}>
      <ToggleGroupPrimitive.Root
        data-slot="toggle-group"
        type="single"
        className={cn(toggleGroupVariants({ variant }), className)}
        {...props}
      />
    </VariantContext.Provider>
  );
}

function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  const variant = React.useContext(VariantContext);
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(itemVariants({ variant }), className)}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
