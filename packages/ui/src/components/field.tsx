import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** Groups a label, a control and its helper or error text, as in the kit's `.rf-field`. */
function Field({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field"
      className={cn("grid min-w-0 content-start gap-[7px]", className)}
      {...props}
    />
  );
}

function FieldHint({ className, ...props }: React.ComponentProps<"small">) {
  return (
    <small
      data-slot="field-hint"
      className={cn("block text-[13px] text-muted-foreground", className)}
      {...props}
    />
  );
}

/** Error text for a field. Give it an id and point the control's `aria-describedby` at it. */
function FieldError({ className, children, ...props }: React.ComponentProps<"small">) {
  if (!children) return null;
  return (
    <small
      data-slot="field-error"
      role="alert"
      className={cn("block text-[13px] font-semibold text-(--error)", className)}
      {...props}
    >
      {children}
    </small>
  );
}

export { Field, FieldError, FieldHint };
