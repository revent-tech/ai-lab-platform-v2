import { Button } from "@repo/ui/components/button";
import type { ComponentProps } from "react";
import { useCopy } from "@/guide/use-copy.ts";

/** Copies `text`. `label` is what it shows; `what` completes its name for screen readers. */
export function CopyButton({
  text,
  label = "Copy",
  what,
  ...props
}: {
  text: string;
  label?: string;
  what: string;
} & Pick<ComponentProps<typeof Button>, "variant" | "size" | "className">) {
  const { copied, copy } = useCopy();
  return (
    <Button
      variant="outline"
      size="sm"
      aria-label={`${label}: ${what}`}
      onClick={() => copy(text)}
      {...props}
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </Button>
  );
}
