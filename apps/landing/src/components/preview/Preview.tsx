import { useTranslations } from "use-intl";
import { agentArt } from "@/data.ts";
import { Approve } from "./Approve.tsx";
import { Row } from "./Row.tsx";
import { copy, row } from "./styles.ts";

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
              src={agentArt("growth-officer", 160)}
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
