import { Pagination } from "@repo/ui/components/pagination";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

export default function PaginationExample() {
  const t = useText();
  const [page, setPage] = useState(1);
  return (
    <Pagination
      page={page}
      pageCount={7}
      onPageChange={setPage}
      label={t("Pagination", "التنقل بين الصفحات")}
      previousLabel={t("Previous page", "الصفحة السابقة")}
      nextLabel={t("Next page", "الصفحة التالية")}
      pageLabel={(n) => t(`Page ${n}`, `الصفحة ${n}`)}
    />
  );
}
