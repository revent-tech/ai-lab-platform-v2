import { useSyncExternalStore } from "react";

/** The quick check's answers. The brief form reads them, so the two can sit far apart on the page. */
export type Quiz = {
  step: number;
  size: string;
  areas: string[];
  pain: string;
  hours: string;
  intent: string;
  notes: string;
};

export const STEPS = ["size", "areas", "pain", "hours", "intent", "notes"] as const;
export type StepKey = (typeof STEPS)[number];

const fresh = (): Quiz => ({
  step: 0,
  size: "",
  areas: [],
  pain: "",
  hours: "",
  intent: "",
  notes: "",
});
let state = fresh();
const listeners = new Set<() => void>();

export const getQuiz = () => state;
export const quizComplete = (q: Quiz) => q.step === STEPS.length;

export function updateQuiz(change: Partial<Quiz>) {
  state = { ...state, ...change };
  listeners.forEach((l) => l());
}
export const resetQuiz = () => {
  state = fresh();
  listeners.forEach((l) => l());
};

const serverState = fresh();
export function useQuiz() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => serverState,
  );
}
