import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { wrap } from "@/lib/layout.ts";
import { eyebrowGap } from "./styles.ts";
import type { Rich, Doc } from "./types.ts";

export function IntroSection({ doc, rich }: { doc: Doc; rich: Rich }) {
  return (
    <section className={cn(wrap, "pt-[67px] pb-14 max-[900px]:pt-12")}>
      <Badge variant="eyebrow" className={eyebrowGap}>
        {doc.eyebrow}
      </Badge>
      <h1 className="mt-5 max-w-[20ch] text-[clamp(40px,5.3vw,76px)] leading-[1.1] tracking-[-0.03em] text-balance">
        {rich("title")}
      </h1>
      <p className="mt-5 max-w-[640px] text-lg">{doc.lead}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {doc.chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium"
          >
            {chip}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">{doc.verified}</p>
    </section>
  );
}
