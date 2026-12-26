import { useState } from "react";
import { useHashParam } from "@/pages/use-page.ts";
import { type Design, presets } from "@/studio/presets.ts";

/** Edited designs by campaign. They last until the guide is reloaded. */
const drafts = new Map<string, Design>();

/** The campaign named in the URL (#studio/launch) and the changes made to it. */
export function useStudio() {
  const id = useHashParam();
  const preset = presets.find((p) => p.id === id) ?? presets[0]!;
  const [, setVersion] = useState(0);
  const design = drafts.get(preset.id) ?? preset.design;

  return {
    preset,
    design,
    edited: drafts.has(preset.id),
    open: (next: string) => {
      location.hash = `studio/${next}`;
    },
    edit: (change: Partial<Design>) => {
      drafts.set(preset.id, { ...design, ...change });
      setVersion((version) => version + 1);
    },
    restore: () => {
      drafts.delete(preset.id);
      setVersion((version) => version + 1);
    },
  };
}

export type Studio = ReturnType<typeof useStudio>;
