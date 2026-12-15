import { Button } from "@repo/ui/components/button";
import { useState } from "react";
import { useTranslations } from "use-intl";
import { agents, type IconName } from "../data";
import { Icon, Svg } from "./Icon";

const row = "flex items-center gap-[13px] border-b border-border py-4";

const copy = "mt-2.5 mb-[18px] text-base";

function Row({ icon, children }: { icon: IconName; children: string }) {
  return (
    <div className={row}>
      <Svg name={icon} />
      {children}
      <Icon name="check" className="ms-auto text-(--status-success)" />
    </div>
  );
}

function Approve() {
  const t = useTranslations("preview");
  const [approved, setApproved] = useState(false);
  if (approved) return <strong>{t("approved")}</strong>;
  return (
    <Button size="sm" onClick={() => setApproved(true)}>
      {t("approve")} <Svg name="check" />
    </Button>
  );
}

/** Sample UI for each of the four "how it works" steps. */
export function Preview({ step }: { step: number }) {
  const t = useTranslations("preview");
  const tMock = useTranslations("overview.mock");
  const tAgents = useTranslations("agents");
  switch (step) {
    case 0:
      return (
        <>
          <h3>{tMock("workspace")}</h3>
          <Row icon="hr">{t("teamWorkspace")}</Row>
          <Row icon="exec">{t("owner")}</Row>
          <Row icon="support">English / العربية</Row>
        </>
      );
    case 1:
      return (
        <>
          <h3>{t("sources")}</h3>
          <Row icon="sales">Google Analytics</Row>
          <Row icon="search">Search Console</Row>
        </>
      );
    case 2:
      return (
        <>
          <div className={row}>
            <img
              className="w-12"
              draggable="false"
              alt=""
              width="160"
              height="160"
              src={`/media/${agents[0]?.art}-160.webp`}
            />
            {tAgents("growth-officer.name")}
          </div>
          <p className={copy}>{t("prompt")}</p>
          <small>{t("promptMeta")}</small>
        </>
      );
    default:
      return (
        <>
          <h3>{t("postTitle")}</h3>
          <p className={copy}>{t("post")}</p>
          <Approve />
        </>
      );
  }
}
