import { cva, type VariantProps } from "class-variance-authority";
import { XIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

const alertVariants = cva("flex items-center gap-4 border bg-background", {
  variants: {
    variant: {
      /** Something about the page's state, colored by `tone`. */
      status: "justify-between rounded-2xl border-current px-[18px] py-[15px] text-[15px]",
      /** A calm note with an accent edge, such as "ready for review". */
      note: "rounded-[22px] border-border border-s-[5px] border-s-(--agent-accent,var(--color-brand-purple)) p-6 text-foreground",
    },
    tone: { info: "", success: "", warning: "", error: "" },
  },
  compoundVariants: [
    { variant: "status", tone: "info", className: "text-info" },
    { variant: "status", tone: "success", className: "text-success" },
    { variant: "status", tone: "warning", className: "text-warning" },
    { variant: "status", tone: "error", className: "text-error" },
  ],
  defaultVariants: { variant: "status", tone: "info" },
});

type AlertTone = NonNullable<VariantProps<typeof alertVariants>["tone"]>;

/** Stays on the page until it is dealt with. For a passing confirmation, use a toast. */
function Alert({
  className,
  variant,
  tone,
  onDismiss,
  dismissLabel = "Dismiss",
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    /** Adds a dismiss button. */
    onDismiss?: () => void;
    dismissLabel?: string;
  }) {
  return (
    <div
      data-slot="alert"
      role={tone === "error" ? "alert" : undefined}
      className={cn(alertVariants({ variant, tone }), className)}
      {...props}
    >
      {children}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full outline-none hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <XIcon className="size-4" />
        </button>
      )}
    </div>
  );
}

export { Alert, alertVariants, type AlertTone };
