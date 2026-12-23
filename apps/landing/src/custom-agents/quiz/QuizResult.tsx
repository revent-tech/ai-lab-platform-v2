import { Button } from "@repo/ui/components/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@repo/ui/components/collapsible";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import type { useQuiz } from "../store.ts";
import type { optionKeys } from "./constants.ts";

type Props = { q: ReturnType<typeof useQuiz>; go: (step: number) => void };

/** The estimate and suggestions shown once every question is answered. */
export function QuizResult({ q, go }: Props) {
  const t = useTranslations("customAgentsQuiz");
  const hours = q.hours ? t(`estimates.${q.hours as "under5"}`) : "";
  const ideas = q.areas as (typeof optionKeys.areas)[number][];
  return (
    <div>
      <p className="mt-2.5 text-[clamp(26px,2vw,32px)] font-semibold text-brand">
        {q.hours && t("hoursUnit", { range: hours })}
      </p>
      <p className="mt-2.5 text-base">{t("timeNote")}</p>
      <div className="mt-[22px] border-s-[3px] border-(--color-brand-purple) ps-4">
        <b className="text-[17px] font-medium">{t("idea")}</b>
        <p className="mt-1 text-base [word-break:break-word]">
          {t(`suggestions.${ideas[0] ?? "other"}`)}
        </p>
        {ideas.length > 1 && (
          <Collapsible className="mt-3">
            <CollapsibleTrigger className="text-[15px]">{t("more")}</CollapsibleTrigger>
            <CollapsibleContent>
              {ideas.slice(1).map((area) => (
                <div key={area} className="mt-3">
                  <small className="block font-medium">{t(`options.areas.${area}`)}</small>
                  <p className="mt-1 text-base">{t(`suggestions.${area}`)}</p>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        )}
        {q.pain.trim() && (
          <p className="ph-no-capture mt-3 text-base [word-break:break-word]">
            {t("yourTask") + q.pain.trim()}
          </p>
        )}
      </div>
      <div className="mt-[25px] flex flex-wrap items-center justify-between gap-3">
        <Button variant="link" className="font-medium" onClick={() => go(q.step - 1)}>
          {t("back")}
        </Button>
        <Button asChild size="sm" className="ms-auto">
          <a href="#build">
            {t("prepare")}
            <PIcon name="right" />
          </a>
        </Button>
      </div>
      <a
        className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
        href="#previews"
      >
        {t("explore")}
        <PIcon name="right" />
      </a>
    </div>
  );
}
