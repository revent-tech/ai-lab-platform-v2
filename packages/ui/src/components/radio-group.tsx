import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("flex gap-2.5", className)}
      {...props}
    />
  );
}

/** A plain radio button. Pair it with a `Label`. */
function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer grid size-5 shrink-0 cursor-pointer place-items-center rounded-full border border-(--text-muted) bg-background outline-none hover:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-(--error) data-[state=checked]:border-primary",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="size-2.5 rounded-full bg-primary" />
    </RadioGroupPrimitive.Item>
  );
}

/** A selectable card; put the icon and label inside. */
function RadioCard({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-card"
      className={cn(
        "flex min-h-[54px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-[13px] border border-input font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=checked]:border-(--link) data-[state=checked]:bg-secondary data-[state=checked]:text-brand",
        className,
      )}
      {...props}
    />
  );
}

export { RadioCard, RadioGroup, RadioGroupItem };
