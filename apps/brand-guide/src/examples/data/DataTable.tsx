import { Badge } from "@repo/ui/components/badge";
import { Input } from "@repo/ui/components/input";
import { NativeSelect } from "@repo/ui/components/native-select";
import { Pagination } from "@repo/ui/components/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  TableSortHead,
} from "@repo/ui/components/table";
import { useText } from "@/guide/locale.ts";
import { STATUSES, useAgentTable } from "@/guide/use-agent-table.ts";

export default function DataTable() {
  const t = useText();
  const table = useAgentTable();
  const columns = [
    ["name", t("Agent", "الوكيل")],
    ["status", t("Status", "الحالة")],
    ["runs", t("Runs", "مرات التشغيل")],
  ] as const;

  return (
    <div className="grid gap-[18px]">
      <div className="flex flex-wrap justify-between gap-2.5">
        <Input
          type="search"
          className="w-[min(310px,100%)]"
          aria-label={t("Search agents", "البحث عن وكيل")}
          placeholder={t("Search agents…", "ابحث عن وكيل…")}
          value={table.search}
          onChange={(e) => table.setSearch(e.target.value)}
        />
        <div className="w-[200px]">
          <NativeSelect
            aria-label={t("Filter by status", "التصفية حسب الحالة")}
            value={table.status}
            onChange={(e) => table.setStatus(e.target.value)}
          >
            <option value="">{t("All statuses", "كل الحالات")}</option>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {t(s.en, s.ar)}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>
      <Table variant="framed" label={t("Agent activity", "نشاط الوكلاء")} className="min-w-[560px]">
        <TableHeader>
          <TableRow>
            {columns.map(([key, title]) => (
              <TableSortHead key={key} sort={table.sortOf(key)} onSort={() => table.sortBy(key)}>
                {title}
              </TableSortHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {table.rows.map((row) => (
            <TableRow key={row.slug}>
              <TableCell className="font-semibold">
                <img src={row.image} alt="" className="me-2.5 inline w-[34px]" />
                {row.name}
              </TableCell>
              <TableCell>
                <Badge variant="status" tone={row.tone}>
                  {row.status}
                </Badge>
              </TableCell>
              <TableCell>{row.runs}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {table.total === 0 ? (
        <p className="text-muted-foreground">
          {t(
            "No agents match. Clear the search or change the status.",
            "لا توجد نتائج. امسح البحث أو غيّر الحالة.",
          )}
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <output className="text-sm text-muted-foreground">
            <bdi dir="ltr">{`${table.from}–${table.to}`}</bdi> {t("of", "من")} {table.total}
          </output>
          <Pagination
            page={table.page}
            pageCount={table.pageCount}
            onPageChange={table.setPage}
            label={t("Pagination", "التنقل بين الصفحات")}
            previousLabel={t("Previous page", "الصفحة السابقة")}
            nextLabel={t("Next page", "الصفحة التالية")}
            pageLabel={(n) => t(`Page ${n}`, `الصفحة ${n}`)}
          />
        </div>
      )}
    </div>
  );
}
