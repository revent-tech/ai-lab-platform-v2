import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import type { Doc } from "./types.ts";

export function ContactSection({ doc }: { doc: Doc }) {
  return (
    <section className={cn(wrap, block, anchor, "border-t border-border text-center")}>
      <h2>{doc.contact.title}</h2>
      <p className="mx-auto mt-3 max-w-[560px]">{doc.contact.text}</p>
      <Button asChild className="mt-6">
        <a href={`mailto:${doc.contact.email}`}>{doc.contact.email}</a>
      </Button>
    </section>
  );
}
