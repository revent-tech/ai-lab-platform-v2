import { AgentCard } from "@repo/ui/components/agent-card";
import { Button } from "@repo/ui/components/button";
import type { CSSProperties } from "react";
import { agent } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

const officer = agent("growth-officer");

export default function AgentCardExample() {
  const t = useText();
  return (
    <AgentCard
      style={{ "--agent-accent": officer.accent } as CSSProperties}
      image={officer.image}
      name={t(officer.name, officer.arabic)}
      description={t(officer.summary, officer.arSummary)}
    >
      <Button size="sm">{t("Explore agent", "استكشف الوكيل")}</Button>
    </AgentCard>
  );
}
