import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";

/** The step bar: which of the steps the visitor is on and which they have passed. */
export function ApplyProgress({ step }: { step: number }) {
  const t = useTranslations("partnersApply");
  return (
    <ol className="mb-8 flex gap-2 text-sm font-medium text-muted-foreground max-[740px]:text-[13px]">
      {(t.raw("steps") as string[]).map((name, i) => (
        <li
          key={name}
          aria-current={i === step ? "step" : undefined}
          className={cn(
            "flex-1 before:mb-[9px] before:block before:h-[5px] before:rounded-md before:bg-secondary before:content-[''] aria-[current]:text-brand",
            i <= step && "before:bg-(--color-brand-purple)",
          )}
        >
          {name}
        </li>
      ))}
    </ol>
  );
}
