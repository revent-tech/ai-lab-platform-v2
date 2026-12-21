import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { sectionHead } from "./styles.ts";
import type { Doc } from "./types.ts";
import { BRIEF_URL } from "./constants.ts";

export function StatusSection({ doc }: { doc: Doc }) {
  return (
    <section className={cn(wrap, block, anchor, "border-t border-border")}>
      <div className={sectionHead}>
        <Badge variant="eyebrow">{doc.status.eyebrow}</Badge>
        <h2>{doc.status.title}</h2>
      </div>
      <div className="grid grid-cols-2 gap-10 max-[780px]:grid-cols-1">
        <div>
          <h3 className="mb-3 text-xl">{doc.status.doneTitle}</h3>
          <ul className="flex list-disc flex-col gap-2 ps-6">
            {doc.status.done.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xl">{doc.status.nextTitle}</h3>
          <ul className="flex list-disc flex-col gap-2 ps-6">
            {doc.status.next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-10 max-w-[720px]">{doc.status.brief}</p>
      <Button asChild variant="outline" className="mt-5">
        <a href={BRIEF_URL} download>
          {doc.status.download}
        </a>
      </Button>
    </section>
  );
}
