import type { CSSProperties } from "react";
import { useLocale, useTranslations } from "use-intl";
import { Icon } from "@/components/Icon.tsx";
import { agentArt, tones, type agents } from "@/data.ts";
import { guideHref } from "@/lib/guides.ts";
import { AgentPlanAction } from "./AgentPlanAction.tsx";
import { PlanPill } from "./PlanPill.tsx";
import { art, body, card, cardActions, cardLink, panel } from "./card-styles.ts";

/** One agent: the card opens its guide, and the button starts it or shows the plan it needs. */
export function AgentCard({ agent }: { agent: (typeof agents)[number] }) {
  const t = useTranslations("explore");
  const tAgents = useTranslations("agents");
  const tDepartments = useTranslations("departments");
  const locale = useLocale();
  const name = tAgents(`${agent.slug}.name`);
  return (
    <article className={card} style={{ "--tone": tones[agent.art] } as CSSProperties}>
      <div className={panel}>
        <img
          className={art}
          draggable="false"
          loading="lazy"
          src={agentArt(agent.slug, 320)}
          width="320"
          height="320"
          alt=""
        />
        <PlanPill slug={agent.slug} />
      </div>
      <div className={body}>
        <span className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
          <Icon name={agent.icon} />
          {tDepartments(agent.department)}
        </span>
        <h3 className="mt-1.5">{name}</h3>
        <p className="mt-1 text-base">{tAgents(`${agent.slug}.summary`)}</p>
        <div className={cardActions}>
          <a
            className={cardLink}
            href={guideHref(locale, agent.slug)}
            aria-label={`${t("guide")}: ${name}`}
          >
            {t("guide")} <Icon name="next" className="size-[1em]" />
          </a>
          <AgentPlanAction slug={agent.slug} name={name} />
        </div>
      </div>
    </article>
  );
}
