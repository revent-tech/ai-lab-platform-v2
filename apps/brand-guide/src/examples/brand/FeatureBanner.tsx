import { Button } from "@repo/ui/components/button";
import { FeatureBanner } from "@repo/ui/components/feature-banner";
import type { CSSProperties } from "react";
import { agent } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

const officer = agent("customer-copilot");

export default function FeatureBannerExample() {
  const t = useText();
  return (
    <FeatureBanner
      style={{ "--agent-accent": officer.accent } as CSSProperties}
      image={officer.image}
      title={t(officer.name, officer.arabic)}
      description={t(officer.summary, officer.arSummary)}
    >
      <Button size="sm">{t("Explore agent", "استكشف الوكيل")}</Button>
    </FeatureBanner>
  );
}
