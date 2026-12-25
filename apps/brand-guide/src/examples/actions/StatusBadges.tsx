import { Badge } from "@repo/ui/components/badge";
import { useText } from "@/guide/locale.ts";

export default function StatusBadges() {
  const t = useText();
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge variant="status" tone="success">
        {t("Active", "نشط")}
      </Badge>
      <Badge variant="status" tone="warning">
        {t("In review", "قيد المراجعة")}
      </Badge>
      <Badge variant="status">{t("Paused", "متوقف")}</Badge>
      <Badge variant="status" tone="error">
        {t("Failed", "فشل")}
      </Badge>
    </div>
  );
}
