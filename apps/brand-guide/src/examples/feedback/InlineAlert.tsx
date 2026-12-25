import { Alert } from "@repo/ui/components/alert";
import { Button } from "@repo/ui/components/button";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

export default function InlineAlert() {
  const t = useText();
  const [open, setOpen] = useState(true);
  if (!open)
    return (
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        {t("Show alert", "عرض التنبيه")}
      </Button>
    );
  return (
    <Alert tone="warning" onDismiss={() => setOpen(false)} dismissLabel={t("Dismiss", "إغلاق")}>
      {t(
        "Reconnect your calendar to resume daily briefs.",
        "أعد ربط التقويم لاستئناف الملخصات اليومية.",
      )}
    </Alert>
  );
}
