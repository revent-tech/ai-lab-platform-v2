import tokens from "@kit/Source/brand-tokens.json";
import { Rules } from "@/foundations/Rules.tsx";
import { SemanticColors } from "@/foundations/SemanticColors.tsx";
import { Swatch } from "@/foundations/Swatch.tsx";
import { Section } from "@/guide/Section.tsx";

const RULES = [
  [
    "Text and buttons",
    "Ink on white or white on midnight. White on indigo for the main action. Small text sits on a solid color, never on the gradient.",
  ],
  [
    "Gradient",
    "Teal, blue, purple and magenta at 0, 40, 71 and 100%. Horizontal on rules, diagonal on large areas.",
  ],
  ["In code", "Use the variable, never the hex value, so a color follows the theme."],
] as const;

export function Colors() {
  return (
    <Section
      id="colors"
      title="Color"
      text="Four gradient colors and indigo carry the brand, navy carries the dark theme, and the accents belong to agents and status. Select a swatch to copy its variable."
    >
      <div className="mb-[18px] h-24 rounded-[22px] bg-(image:--gradient-brand)" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3.5">
        {Object.entries(tokens.color).map(([name, hex]) => (
          <Swatch key={name} name={name} hex={hex} />
        ))}
      </div>
      <SemanticColors />
      <Rules rules={RULES} />
    </Section>
  );
}
