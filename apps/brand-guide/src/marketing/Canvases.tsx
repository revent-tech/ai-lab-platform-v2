import { Rules } from "@/foundations/Rules.tsx";
import { Section } from "@/guide/Section.tsx";
import { FORMATS } from "@/studio/formats.ts";

const RULES = [
  [
    "One idea per image",
    "One headline, one supporting line and one action, with one agent's form.",
  ],
  [
    "Type on a 1080 px post",
    "Start at 100 px for the headline, 37 px for supporting text and 29 px for the action.",
  ],
  [
    "Check the crop",
    "Keep words clear of story controls and profile pictures. Read it at phone size.",
  ],
] as const;

export function Canvases() {
  return (
    <Section
      id="canvases"
      title="Canvases"
      text="Drawn to one scale, so you can see how they compare."
    >
      <ul className="flex flex-wrap items-end gap-x-6 gap-y-8">
        {FORMATS.map(({ name, width, height }) => (
          <li key={name}>
            <div
              className="rounded-[6px] border border-border bg-secondary"
              style={{ width: width / 9, height: height / 9 }}
            />
            <b className="mt-2.5 block text-[15px] font-semibold">{name}</b>
            <span className="text-sm text-muted-foreground tabular-nums">
              {width} × {height}
            </span>
          </li>
        ))}
      </ul>
      <Rules rules={RULES} />
    </Section>
  );
}
