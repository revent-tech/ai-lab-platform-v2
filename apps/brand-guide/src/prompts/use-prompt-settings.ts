import { useState } from "react";
import { agent as agentOf } from "@/guide/agents.ts";
import type { Locale } from "@/guide/locale.ts";
import { brandValues } from "@/prompts/brand-values.ts";

export function usePromptSettings() {
  const [slug, setSlug] = useState("growth-officer");
  const [language, setLanguage] = useState<Locale>("en");
  const [withContext, setWithContext] = useState(true);
  const agent = agentOf(slug);
  return {
    agent,
    setSlug,
    language,
    setLanguage,
    withContext,
    setWithContext,
    brand: brandValues(agent, language),
  };
}

export type PromptSettingsState = ReturnType<typeof usePromptSettings>;
