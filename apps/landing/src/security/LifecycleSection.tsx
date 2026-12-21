import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { sectionHead } from "./styles.ts";
import type { Rich, Doc } from "./types.ts";

export function LifecycleSection({ doc, rich }: { doc: Doc; rich: Rich }) {
  return (
    <section className={cn(wrap, block, anchor, "border-t border-border")}>
      <div className={sectionHead}>
        <Badge variant="eyebrow">{doc.lifecycle.eyebrow}</Badge>
        <h2>{doc.lifecycle.title}</h2>
      </div>
      <ol className="grid grid-cols-3 gap-x-10 gap-y-10 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
        {doc.lifecycle.steps.map((step, i) => (
          <li key={i} className="border-t border-border pt-6">
            <span className="text-sm font-medium text-muted-foreground">{i + 1}</span>
            <h3 className="mt-1 mb-2 text-xl">{step.title}</h3>
            <p className="text-base">{rich(`lifecycle.steps.${i}.text`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
