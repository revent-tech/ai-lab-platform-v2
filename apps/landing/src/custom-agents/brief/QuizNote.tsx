import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { updateQuiz } from "../store.ts";

/** Tells the visitor their quick-check answers go along with the brief, and lets them redo it. */
export function QuizNote() {
  const t = useTranslations("customAgentsBuild");
  return (
    <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-secondary px-3.5 py-2.5 text-sm font-medium">
      <PIcon name="check" className="text-(--status-success)" />
      <span>{t("quizNote")}</span>
      <a
        className="ms-auto text-brand underline underline-offset-[3px]"
        href="#agent"
        onClick={() => updateQuiz({ step: 0 })}
      >
        {t("edit")}
      </a>
    </div>
  );
}
