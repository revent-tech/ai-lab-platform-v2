import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { sectionHead } from "./styles.ts";
import type { Rich, Doc } from "./types.ts";

export function FaqSection({ doc, rich }: { doc: Doc; rich: Rich }) {
  return (
    <section className={cn(wrap, block, anchor, "border-t border-border")}>
      <div className={sectionHead}>
        <Badge variant="eyebrow">{doc.faq.eyebrow}</Badge>
        <h2>{doc.faq.title}</h2>
      </div>
      <Accordion type="single" collapsible className="max-w-[820px]">
        {doc.faq.items.map((item, i) => (
          <AccordionItem key={i} value={String(i)}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>
              <p>{rich(`faq.items.${i}.a`)}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
