import { Card } from "@repo/ui/components/card";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import { track } from "@/lib/events.ts";
import { quizComplete, STEPS, updateQuiz, useQuiz } from "../store.ts";
import { QuizHeader } from "./QuizHeader.tsx";
import { QuizQuestion } from "./QuizQuestion.tsx";
import { QuizResult } from "./QuizResult.tsx";

/** Six short questions, answered in the page. Nothing is sent anywhere. */
export function Check() {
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
    if (step > q.step) track("form_step_completed", { form: "quiz", step });
    updateQuiz({ step });
  };

  return (
    <Card ref={card} className="scroll-mt-2.5 p-[clamp(22px,2.6vw,38px)]">
      <QuizHeader q={q} done={done} />
      <h3
        ref={heading}
        id="check-prompt"
        tabIndex={-1}
        className="text-[clamp(21px,1.9vw,27px)] leading-[1.22] outline-none"
      >
        {done ? t("resultTitle") : t(`q.${key!}`)}
      </h3>

      {done ? <QuizResult q={q} go={go} /> : <QuizQuestion q={q} go={go} />}
    </Card>
  );
}
