import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

export default function FilterChips() {
  const t = useText();
  const [team, setTeam] = useState("all");
  return (
    <ToggleGroup
      aria-label={t("Team", "الفريق")}
      value={team}
      onValueChange={(value) => value && setTeam(value)}
    >
      <ToggleGroupItem value="all">{t("All", "الكل")}</ToggleGroupItem>
      <ToggleGroupItem value="marketing">{t("Marketing", "التسويق")}</ToggleGroupItem>
      <ToggleGroupItem value="sales">{t("Sales", "المبيعات")}</ToggleGroupItem>
    </ToggleGroup>
  );
}
