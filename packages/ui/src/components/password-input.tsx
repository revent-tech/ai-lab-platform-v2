import * as React from "react";

import { Input } from "@repo/ui/components/input";
import { cn } from "@repo/ui/lib/utils";

/** A password field with a button that shows what was typed. */
function PasswordInput({
  className,
  showLabel = "Show",
  hideLabel = "Hide",
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & {
  /** Button text, for localized pages. */
  showLabel?: string;
  hideLabel?: string;
}) {
  const [visible, setVisible] = React.useState(false);

  return (
    <div data-slot="password-input" className="flex items-center gap-2.5">
      <Input
        type={visible ? "text" : "password"}
        autoComplete="current-password"
        className={cn("flex-1", className)}
        disabled={disabled}
        {...props}
      />
      <button
        type="button"
        aria-controls={props.id}
        disabled={disabled}
        onClick={() => setVisible((v) => !v)}
        className="min-h-[47px] shrink-0 cursor-pointer rounded-[12px] bg-secondary px-[15px] font-semibold text-brand outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {visible ? hideLabel : showLabel}
      </button>
    </div>
  );
}

export { PasswordInput };
