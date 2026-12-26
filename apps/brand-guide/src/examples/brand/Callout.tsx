import { Callout } from "@repo/ui/components/callout";
import type { CSSProperties } from "react";
import { agent } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

const officer = agent("business-pulse");

export default function CalloutExample() {
  const t = useText();
  return (
    <Callout
      style={{ "--agent-accent": officer.accent } as CSSProperties}
      eyebrow={t("Analytics", "التحليلات")}
      title={t(officer.summary, officer.arSummary)}
    >
      {t(officer.name, officer.arabic)}
    </Callout>
  );
}
