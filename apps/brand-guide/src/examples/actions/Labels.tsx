import { Badge } from "@repo/ui/components/badge";
import { useText } from "@/guide/locale.ts";

export default function Labels() {
  const t = useText();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="tag">{t("Marketing", "التسويق")}</Badge>
      <Badge variant="chip">English</Badge>
      <Badge variant="chip" lang="ar">
        العربية
      </Badge>
      <Badge>{t("New this week", "جديد هذا الأسبوع")}</Badge>
    </div>
  );
}
