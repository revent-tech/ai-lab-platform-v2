import { Button } from "@repo/ui/components/button";
import { PlusIcon } from "lucide-react";
import { useText } from "@/guide/locale.ts";

export default function ButtonSizes() {
  const t = useText();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>{t("Default", "عادي")}</Button>
      <Button size="sm">{t("Small", "صغير")}</Button>
      <Button size="icon" variant="outline" aria-label={t("Add", "إضافة")}>
        <PlusIcon className="size-4" />
      </Button>
      <Button size="sm" disabled>
        {t("Disabled", "معطّل")}
      </Button>
    </div>
  );
}
