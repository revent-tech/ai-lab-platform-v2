import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";
import { useLocale, useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { agents } from "@/data";
import { guideHref } from "@/lib/guides";
import { wrap } from "@/lib/layout";
import { Mark } from "@/pricing/Mark.tsx";
import { useAgentNames } from "@/pricing/use-agent-names.ts";
import { compareRows, freeAgents, type Cell } from "@/pricing.ts";

const cellBase =
  "border-b border-border px-2.5 py-[17px] text-center font-normal first:w-[40%] first:text-start max-[540px]:px-[3px] max-[540px]:py-3 max-[540px]:first:w-[37%]";
const rowHover = "hover:bg-(--surface-card) dark:hover:bg-(--color-navy-850)";

export function Compare() {
  const t = useTranslations("pricing");
  const tValues = useTranslations("pricing.compare.values");
  const { sorted } = useAgentNames();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const cell = (c: Cell) =>
    typeof c === "boolean" ? <Mark included={c} /> : tValues(c[0], { value: String(c[1]) });

  return (
    <section id="comparison" className={cn(wrap, "max-w-[960px] py-[106px] max-[900px]:py-[75px]")}>
      <Badge variant="eyebrow">{t("compare.eyebrow")}</Badge>
      <h2 className="text-[clamp(38px,4vw,58px)]">{t("compare.title")}</h2>
      <table className="w-full table-fixed border-separate border-spacing-0 text-base max-[540px]:text-[13px]">
        <caption className="sr-only">{t("compare.caption")}</caption>
        <thead>
          <tr>
            {[t("compare.workspace"), t("free.name"), t("pro.name"), t("max.name")].map((label) => (
              <th
                key={label}
                scope="col"
                className={cn(
                  cellBase,
                  "sticky top-(--bar-bottom) z-1 bg-(--surface-card) text-lg font-semibold first:rounded-s-[14px] last:rounded-e-[14px] dark:bg-(--color-navy-850) max-[540px]:text-[13px]",
                )}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((row) => (
            <tr key={row.key} className={rowHover}>
              <th scope="row" className={cellBase}>
                {t(`compare.rows.${row.key}`)}
              </th>
              {row.cells.map((c, i) => (
                <td key={i} className={cellBase}>
                  {cell(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tbody>
          <tr className={rowHover}>
            <th colSpan={4} className={cellBase}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="agent-rows"
                onClick={() => setOpen((o) => !o)}
                className="flex w-full items-center justify-between font-semibold text-primary"
              >
                {t("compare.allAgents", { count: String(agents.length) })}
                <Icon name="down" className={cn("transition-transform", open && "rotate-180")} />
              </button>
            </th>
          </tr>
        </tbody>
        <tbody id="agent-rows" hidden={!open}>
          {sorted.map((a) => (
            <tr key={a.slug} className={rowHover}>
              <th scope="row" className={cellBase}>
                <a href={guideHref(locale, a.slug)}>
                  {a.name} <Icon name="up" className="w-[.95em]" />
                </a>
              </th>
              <td className={cellBase}>
                {freeAgents.includes(a.slug) ? tValues("basic") : <Mark included={false} />}
              </td>
              <td className={cellBase}>{tValues("full")}</td>
              <td className={cellBase}>{tValues("full")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
