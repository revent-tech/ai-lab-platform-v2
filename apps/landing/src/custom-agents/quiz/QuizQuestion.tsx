import { Button } from "@repo/ui/components/button";
import { Textarea } from "@repo/ui/components/textarea";
import { Toggle } from "@repo/ui/components/toggle";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { getQuiz, STEPS, updateQuiz, type useQuiz } from "../store.ts";
import { choice, optionKeys, sizeIcons } from "./constants.ts";

type Props = { q: ReturnType<typeof useQuiz>; go: (step: number) => void };

/** The current question's input and the back/continue buttons. */
export function QuizQuestion({ q, go }: Props) {
  const t = useTranslations("customAgentsQuiz");
  const key = STEPS[q.step];
  return (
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
  );
}
