import { Button } from "@repo/ui/components/button";
import { useState } from "react";
import { useTranslations } from "use-intl";
import { Svg } from "../icon/Svg.tsx";

export function Approve() {
  const t = useTranslations("preview");
  const [approved, setApproved] = useState(false);
  if (approved) return <strong>{t("approved")}</strong>;
  return (
    <Button size="sm" onClick={() => setApproved(true)}>
      {t("approve")} <Svg name="check" />
    </Button>
  );
}
