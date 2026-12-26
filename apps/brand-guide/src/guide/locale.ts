import { createContext, useContext } from "react";

export type Locale = "en" | "ar";

export const LocaleContext = createContext<Locale>("en");

/** Picks the text for the language the examples are shown in. */
export function useText() {
  const locale = useContext(LocaleContext);
  return (en: string, ar: string) => (locale === "ar" ? ar : en);
}
