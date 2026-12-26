import { Button } from "@repo/ui/components/button";
import { EmptyState } from "@repo/ui/components/empty-state";
import { agent } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

export default function EmptyStateExample() {
  const t = useText();
  return (
    <EmptyState
      image={agent("sales-officer").image}
      title={t("No proposals yet", "لا توجد عروض بعد")}
      description={t("Your first draft will show up here.", "ستظهر مسودتك الأولى هنا.")}
    >
      <Button size="sm">{t("New proposal", "عرض جديد")}</Button>
    </EmptyState>
  );
}
