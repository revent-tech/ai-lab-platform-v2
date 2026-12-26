import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "block min-h-[100px] resize-y w-full min-w-0 rounded-[11px] border border-(--text-muted) bg-background px-[13px] py-2.5 text-base font-normal transition-colors duration-150 outline-none placeholder:text-muted-foreground placeholder:opacity-85 hover:enabled:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-75 read-only:bg-secondary read-only:text-muted-foreground aria-invalid:border-(--error) aria-invalid:hover:enabled:border-(--error) aria-invalid:shadow-[0_0_0_1px_var(--error)]",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
