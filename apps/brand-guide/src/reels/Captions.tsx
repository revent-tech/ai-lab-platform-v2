import { Rules } from "@/foundations/Rules.tsx";
import { Section } from "@/guide/Section.tsx";

const RULES = [
  ["Two lines at most", "Shorten a long cue or split it across shots."],
  ["Size", "At least 4.5% of the frame's height: 87 px on a 1920 px reel."],
  [
    "English type",
    "Inter, 500 to 600. The kit does not ship the font, so get it from its own site.",
  ],
  [
    "Arabic type",
    "IBM Plex Sans Arabic, aligned right, with 15% more line height and no letter spacing.",
  ],
  ["Contrast", "At least 4.5 to 1 against the lightest frame, on a 70 to 80% navy scrim."],
  [
    "Position",
    "The whole caption stays inside the safe area. The CEO Brain reel sits too low; do not copy that.",
  ],
] as const;

export function Captions() {
  return (
    <Section
      id="captions"
      title="Captions"
      text="Most people watch with the sound off, so the captions carry the story."
    >
      <Rules rules={RULES} />
    </Section>
  );
}
