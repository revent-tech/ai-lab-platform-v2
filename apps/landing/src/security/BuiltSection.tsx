import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { sectionHead } from "./styles.ts";
import type { Rich, Doc } from "./types.ts";

export function BuiltSection({ doc, rich }: { doc: Doc; rich: Rich }) {
  return (
    <section className={cn(wrap, block, anchor, "border-t border-border")}>
      <div className={sectionHead}>
        <Badge variant="eyebrow">{doc.built.eyebrow}</Badge>
        <h2>{doc.built.title}</h2>
      </div>
      <ul className="grid grid-cols-2 gap-x-10 gap-y-10 max-[780px]:grid-cols-1">
        {doc.built.items.map((item, i) => (
          <li key={i} className="border-t border-border pt-6">
            <h3 className="mb-3 text-xl">{item.title}</h3>
            <div className="flex flex-col gap-3">
              {item.paras.map((_, j) => (
                <p key={j} className="text-base">
                  {rich(`built.items.${i}.paras.${j}`)}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
