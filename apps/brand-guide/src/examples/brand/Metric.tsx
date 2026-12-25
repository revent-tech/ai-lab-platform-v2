import { Metric } from "@repo/ui/components/metric";
import { useText } from "@/guide/locale.ts";

export default function MetricExample() {
  const t = useText();
  return <Metric value="14" label={t("Agents in one workspace", "وكيلًا في مساحة عمل واحدة")} />;
}
