import { Rules } from "@/foundations/Rules.tsx";
import { Section } from "@/guide/Section.tsx";

const RULES = [
  [
    "One form through the story",
    "Follow one agent's form from the first scene to the last. It turns, unfolds and settles; it never becomes another agent's.",
  ],
  [
    "The logo holds still",
    "Animate the artwork, not the logo. It stays upright, whole and in its own colors.",
  ],
  [
    "Cut on an action",
    "Change shot on a tap, a typed word or an answer. Give people time to read the source.",
  ],
  [
    "Show the work",
    "Question, answer, evidence, then a person deciding. Say when a screen is a mockup, and invent the names in it.",
  ],
  [
    "Speech comes first",
    "Lower the music under narration. Use short interface sounds on taps only.",
  ],
  [
    "Loops",
    "The kit's agent loops are 160 frames at 30 fps. Keep that duration on a 60 fps timeline.",
  ],
  [
    "Own the sound",
    "Confirm the rights to every voice, track and effect. The kit includes no audio license.",
  ],
  [
    "Close with one invitation",
    "Keep the last five seconds for the close: one line, then the end card.",
  ],
] as const;

export function Motion() {
  return (
    <Section
      id="motion"
      title="Motion and sound"
      text="How a Revent film moves and what it sounds like."
    >
      <Rules rules={RULES} />
    </Section>
  );
}
