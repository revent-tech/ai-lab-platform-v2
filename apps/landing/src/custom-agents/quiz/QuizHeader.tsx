import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { resetQuiz, STEPS, type useQuiz } from "../store.ts";

type Props = { q: ReturnType<typeof useQuiz>; done: boolean };

/** The agent's name, the progress line and the step bars. */
export function QuizHeader({ q, done }: Props) {
  const t = useTranslations("customAgentsQuiz");
  return (
    <>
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
    </>
  );
}
