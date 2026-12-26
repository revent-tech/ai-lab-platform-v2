import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

export default function SegmentedControl() {
  const t = useText();
  const [period, setPeriod] = useState("week");
  return (
    <ToggleGroup
      variant="segmented"
      aria-label={t("Reporting period", "فترة التقرير")}
      value={period}
      onValueChange={(value) => value && setPeriod(value)}
    >
      <ToggleGroupItem value="day">{t("Day", "يوم")}</ToggleGroupItem>
      <ToggleGroupItem value="week">{t("Week", "أسبوع")}</ToggleGroupItem>
      <ToggleGroupItem value="month">{t("Month", "شهر")}</ToggleGroupItem>
    </ToggleGroup>
  );
}
