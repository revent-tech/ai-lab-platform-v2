import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "block min-h-[47px] w-full min-w-0 rounded-[11px] border border-(--text-muted) bg-background px-[13px] py-2.5 text-base font-normal transition-colors duration-150 outline-none placeholder:text-muted-foreground placeholder:opacity-85 hover:enabled:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-75 read-only:bg-secondary read-only:text-muted-foreground aria-invalid:border-(--error) aria-invalid:hover:enabled:border-(--error)",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
