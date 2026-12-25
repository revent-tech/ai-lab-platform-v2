import { useState } from "react";
import { agents } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

export const STATUSES = [
  { id: "active", en: "Active", ar: "نشط", tone: "success" },
  { id: "review", en: "In review", ar: "قيد المراجعة", tone: "warning" },
  { id: "paused", en: "Paused", ar: "متوقف", tone: "neutral" },
] as const;

/** Sample figures, one per agent. */
const RUNS = [38, 21, 12, 34, 46, 19, 51, 24, 15, 27, 11, 17, 32, 18];
const PAGE_SIZE = 4;

type SortKey = "name" | "status" | "runs";

/** Search, filter, sorting and paging for the sample table. */
export function useAgentTable() {
  const t = useText();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; direction: 1 | -1 } | null>(null);
  const [page, setPage] = useState(1);

  const all = agents.map((a, i) => {
    const state = STATUSES[i % STATUSES.length]!;
    return {
      slug: a.slug,
      image: a.image,
      name: t(a.name, a.arabic),
      statusId: state.id as string,
      status: t(state.en, state.ar),
      tone: state.tone,
      runs: RUNS[i] ?? 0,
    };
  });

  const term = search.trim().toLowerCase();
  const matches = all.filter(
    (row) => row.name.toLowerCase().includes(term) && (!status || row.statusId === status),
  );
  if (sort)
    matches.sort(
      (a, b) =>
        sort.direction *
        String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true }),
    );

  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const rows = matches.slice(start, start + PAGE_SIZE);

  /** Every change to what is listed starts again from the first page. */
  const fromFirstPage =
    <T>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setPage(1);
    };

  return {
    rows,
    search,
    status,
    page: current,
    pageCount,
    total: matches.length,
    from: start + 1,
    to: start + rows.length,
    setPage,
    setSearch: fromFirstPage(setSearch),
    setStatus: fromFirstPage(setStatus),
    sortBy: (key: SortKey) =>
      fromFirstPage(setSort)({
        key,
        direction: sort?.key === key && sort.direction === 1 ? -1 : 1,
      }),
    sortOf: (key: SortKey) =>
      sort?.key !== key
        ? ("none" as const)
        : sort.direction === 1
          ? ("ascending" as const)
          : ("descending" as const),
  };
}
