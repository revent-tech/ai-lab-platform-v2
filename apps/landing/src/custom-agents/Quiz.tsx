import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { Card } from "@repo/ui/components/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@repo/ui/components/collapsible";
import { Textarea } from "@repo/ui/components/textarea";
import { Toggle } from "@repo/ui/components/toggle";
import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import { PIcon, type PartnerIconName } from "@/components/marketing/icons.tsx";
import { CONTACT_CALL_URL } from "@/contact.ts";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { getQuiz, quizComplete, resetQuiz, STEPS, updateQuiz, useQuiz } from "./store.ts";

const sizeIcons: Record<string, PartnerIconName> = {
  startup: "send",
  smb: "company",
  midMarket: "layers",
  enterprise: "trend",
};
const optionKeys = {
  size: ["startup", "smb", "midMarket", "enterprise"],
  areas: ["sales", "marketing", "operations", "finance", "hr", "support", "other"],
  hours: ["under5", "h5to20", "h20to50", "h50plus"],
  intent: ["seePossible", "tryAgent", "buildCustom", "asap"],
} as const;

const choice =
  "min-h-[55px] justify-start gap-2.5 rounded-[14px] px-4 py-3 text-start font-medium whitespace-normal max-[1080px]:gap-1.5 max-[1080px]:p-2.5 max-[1080px]:text-[15px]";

/** Six short questions, answered in the page. Nothing is sent anywhere. */
function Check() {
  const t = useTranslations("customAgentsQuiz");
  const q = useQuiz();
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const done = quizComplete(q);
  const key = STEPS[q.step];

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const rect = card.current?.getBoundingClientRect();
    if (rect && (rect.top < 88 || rect.bottom > innerHeight))
      card.current?.scrollIntoView({ block: "start" });
  }, [q.step]);
  const go = (step: number) => {
    moved.current = true;
    updateQuiz({ step });
  };

  const hours = q.hours ? t(`estimates.${q.hours as "under5"}`) : "";
  const ideas = q.areas as (typeof optionKeys.areas)[number][];

  return (
    <Card ref={card} className="scroll-mt-2.5 p-[clamp(22px,2.6vw,38px)]">
      <div className="flex items-center gap-3">
        <img
          className="drop-shadow-[0_6px_7px_color-mix(in_srgb,var(--color-brand-purple)_21%,transparent)]"
          src="/media/0.webp"
          width="48"
          height="48"
          alt=""
        />
        <div>
          <b className="text-[17px] font-medium">{t("agentName")}</b>
          <small className="block text-sm text-muted-foreground">
            {done ? t("complete") : t("progress", { step: q.step + 1, total: STEPS.length })}
          </small>
        </div>
        {q.step > 0 && (
          <Button
            variant="link"
            className="ms-auto min-h-[42px] gap-1.5 text-sm font-medium"
            onClick={resetQuiz}
          >
            <PIcon name="reset" />
            {t("startOver")}
          </Button>
        )}
      </div>
      <div aria-hidden="true" className="mt-6 mb-[30px] flex gap-[5px]">
        {STEPS.map((s, i) => (
          <i
            key={s}
            className={cn(
              "h-[5px] flex-1 rounded-xl bg-secondary",
              i <= q.step && "bg-(--color-brand-purple)",
            )}
          />
        ))}
      </div>
      <h3
        ref={heading}
        id="check-prompt"
        tabIndex={-1}
        className="text-[clamp(21px,1.9vw,27px)] leading-[1.22] outline-none"
      >
        {done ? t("resultTitle") : t(`q.${key!}`)}
      </h3>

      {done ? (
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
              <p className="mt-3 text-base [word-break:break-word]">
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
      ) : (
        <div>
          {key === "areas" && <p className="mt-2.5 text-base">{t("q.areasHint")}</p>}
          {key === "pain" || key === "notes" ? (
            <div className="mt-5">
              <Textarea
                dir="auto"
                maxLength={1000}
                aria-labelledby="check-prompt"
                className="min-h-[110px]"
                placeholder={t(`q.${key}Placeholder`)}
                value={q[key]}
                onChange={(e) => updateQuiz({ [key]: e.target.value })}
              />
            </div>
          ) : key === "areas" ? (
            <div
              role="group"
              aria-labelledby="check-prompt"
              className="mt-[23px] grid grid-cols-2 gap-3 max-[560px]:grid-cols-1"
            >
              {optionKeys.areas.map((id) => (
                <Toggle
                  key={id}
                  className={choice}
                  pressed={q.areas.includes(id)}
                  onPressedChange={(on) => {
                    const current = getQuiz().areas;
                    updateQuiz({
                      areas: on ? current.concat(id) : current.filter((v) => v !== id),
                    });
                  }}
                >
                  <PIcon
                    name="check"
                    className={cn(
                      "size-[1.25em] rounded-[5px] border border-input p-0.5",
                      q.areas.includes(id) ? "border-(--link)" : "[&>path]:invisible",
                    )}
                  />
                  {t(`options.areas.${id}`)}
                </Toggle>
              ))}
            </div>
          ) : (
            <div
              role="group"
              aria-labelledby="check-prompt"
              className="mt-[23px] grid grid-cols-2 gap-3 max-[560px]:grid-cols-1"
            >
              {optionKeys[key!].map((id) => (
                <Button
                  key={id}
                  type="button"
                  variant="outline"
                  className={cn(
                    choice,
                    "hover:translate-y-0 hover:border-(--link) hover:text-brand aria-pressed:border-(--link) aria-pressed:bg-secondary aria-pressed:text-brand",
                  )}
                  aria-pressed={q[key!] === id}
                  onClick={() => {
                    updateQuiz({ [key!]: id });
                    go(q.step + 1);
                  }}
                >
                  {key === "size" && <PIcon name={sizeIcons[id]!} className="text-brand" />}
                  {t(`options.${key!}.${id}` as "options.size.smb")}
                </Button>
              ))}
            </div>
          )}
          <div className="mt-[25px] flex flex-wrap items-center justify-between gap-3">
            {q.step > 0 ? (
              <Button variant="link" className="font-medium" onClick={() => go(q.step - 1)}>
                {t("back")}
              </Button>
            ) : (
              <span />
            )}
            {(key === "areas" || key === "pain" || key === "notes") && (
              <Button
                size="sm"
                className="ms-auto"
                disabled={key === "areas" && !q.areas.length}
                onClick={() => go(q.step + 1)}
              >
                {(key === "pain" || key === "notes") && !q[key].trim() ? t("skip") : t("continue")}
                <PIcon name="right" />
              </Button>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

export function Quiz() {
  const t = useTranslations("customAgents.agent");
  return (
    <div id="agent" className={cn(anchor, "border-y border-border bg-card")}>
      <div className={cn(wrap, block, split)}>
        <div>
          <Badge variant="eyebrow">{t("caption")}</Badge>
          <h2 className="mb-5 max-w-[18ch] text-[clamp(40px,4.05vw,56px)] max-[940px]:max-w-none max-[740px]:text-[35px]">
            {t("title")}
          </h2>
          <p>{t("text")}</p>
          <a
            className="mt-[26px] flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
            href={CONTACT_CALL_URL}
            target="_blank"
            rel="noopener"
          >
            <PIcon name="calendar" />
            {t("book")}
            <PIcon name="up" />
          </a>
        </div>
        <Check />
      </div>
    </div>
  );
}
