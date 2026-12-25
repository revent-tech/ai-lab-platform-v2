import { AgentBadge } from "@repo/ui/components/agent-badge";
import { agent } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

const officer = agent("sales-officer");

export default function AgentBadgeExample() {
  const t = useText();
  return (
    <AgentBadge
      image={officer.image}
      name={t(officer.name, officer.arabic)}
      team={t("Sales", "المبيعات")}
    />
  );
}
