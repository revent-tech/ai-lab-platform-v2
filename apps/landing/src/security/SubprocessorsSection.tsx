import { Badge } from "@repo/ui/components/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table";
import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { sectionHead } from "./styles.ts";
import type { Rich, Doc } from "./types.ts";

export function SubprocessorsSection({ doc, rich }: { doc: Doc; rich: Rich }) {
  return (
    <section className={cn(wrap, block, anchor, "border-t border-border")}>
      <div className={sectionHead}>
        <Badge variant="eyebrow">{doc.subs.eyebrow}</Badge>
        <h2>{doc.subs.title}</h2>
        <p className="mt-3">{doc.subs.intro}</p>
      </div>
      <Table className="min-w-[720px]">
        <TableHeader>
          <TableRow>
            {doc.subs.heads.map((h) => (
              <TableHead key={h}>{h}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {doc.subs.rows.map((row, i) => (
            <TableRow key={i}>
              {row.map((_, j) => (
                <TableCell key={j} className={cn(j === 0 && "font-medium whitespace-nowrap")}>
                  {rich(`subs.rows.${i}.${j}`)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
