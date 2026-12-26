import { useState } from "react";
import type { Prompt } from "@/prompts/prompts.ts";

/** Fills a prompt with the brand's values and what is typed into its fields. */
export function usePrompt(
  { parts, fields }: Prompt,
  brand: Record<string, string>,
  withContext: boolean,
) {
  const [typed, setTyped] = useState<Record<string, string>>({});
  const valueOf = (label: string) =>
    typed[label]?.trim() || fields.find((field) => field.label === label)!.options[0]!;

  const filled = parts.map((part) => {
    if (part.kind === "text") return { text: part.text, filled: false, context: false };
    if (part.kind === "field") return { text: valueOf(part.label), filled: true, context: false };
    return { text: brand[part.name]!, filled: true, context: part.name === "brand" };
  });

  return {
    typed,
    type: (label: string, value: string) => setTyped((all) => ({ ...all, [label]: value })),
    /** The brand context is long and the same everywhere, so previews leave it out. */
    preview: filled.filter((part) => !part.context),
    hasContext: filled.some((part) => part.context),
    text: filled
      .filter((part) => withContext || !part.context)
      .map((part) => part.text)
      .join("")
      .trim(),
  };
}
