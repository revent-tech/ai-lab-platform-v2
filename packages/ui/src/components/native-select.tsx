import { ChevronDownIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/** A styled native `<select>`: it keeps the browser's own list, validation and mobile picker. */
function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div data-slot="native-select-wrapper" className="relative w-full min-w-0">
      <select
        data-slot="native-select"
        className={cn(
          "block cursor-pointer appearance-none min-h-[47px] w-full min-w-0 rounded-[11px] border border-(--text-muted) bg-background ps-[13px] pe-10 py-2.5 text-base font-normal transition-colors duration-150 outline-none placeholder:text-muted-foreground placeholder:opacity-85 hover:enabled:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-75 aria-invalid:border-(--error) aria-invalid:hover:enabled:border-(--error) aria-invalid:shadow-[0_0_0_1px_var(--error)]",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

export { NativeSelect };
