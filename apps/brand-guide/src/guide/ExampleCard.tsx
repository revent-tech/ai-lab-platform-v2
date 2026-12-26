import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { use, useState } from "react";
import type { Example } from "@/guide/examples.ts";
import { LocaleContext } from "@/guide/locale.ts";
import { useCopy } from "@/guide/use-copy.ts";

/** A live example and, on request, the source of the very file that draws it. */
export function ExampleCard({ example }: { example: Example }) {
  const locale = use(LocaleContext);
  const [codeOpen, setCodeOpen] = useState(false);
  const { copied, copy } = useCopy();
  const { name, code, wide, Component } = example;

  return (
    <article
      className={cn(
        "min-w-0 rounded-[22px] border border-border bg-background p-6 dark:bg-card max-[560px]:p-[18px]",
        wide && "col-span-full",
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-3 border-b border-border pb-4">
        <h3 className="text-base">{name}</h3>
        <div className="flex gap-1.5">
          <Button
            variant="ghost"
            className="h-9 px-3 text-sm"
            aria-expanded={codeOpen}
            aria-label={`Code of ${name}`}
            onClick={() => setCodeOpen((open) => !open)}
          >
            Code
          </Button>
          <Button
            variant="ghost"
            className="h-9 px-3 text-sm"
            aria-label={`Copy ${name}`}
            onClick={() => copy(code)}
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </div>
      <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        <Component />
      </div>
      {codeOpen && (
        <pre
          tabIndex={0}
          className="mt-6 max-h-[340px] overflow-auto rounded-[12px] bg-secondary p-4 font-mono text-[13px] leading-relaxed tracking-normal"
        >
          {code}
        </pre>
      )}
    </article>
  );
}
