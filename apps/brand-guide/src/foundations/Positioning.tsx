import { Rules } from "@/foundations/Rules.tsx";
import { Section } from "@/guide/Section.tsx";

/** Where to begin the story, by who is listening. */
const STARTS = [
  [
    "For a founder",
    "Start with a morning brief. Show how CEO Brain brings priorities into one place.",
  ],
  [
    "For a marketing lead",
    "Turn a campaign brief into a weekly calendar. Show the draft and the approval step.",
  ],
  [
    "For a support lead",
    "Start with a customer question. Show a reply based on the team's own policies.",
  ],
] as const;

export function Positioning() {
  return (
    <Section
      id="positioning"
      title="Positioning"
      text="Revent AI Lab brings AI agents for sales, marketing, hiring and operations into one workspace. Teams work in English and Arabic, and review drafts before they go live."
    >
      <p className="font-heading text-[clamp(26px,3vw,38px)] leading-tight font-[650] tracking-[-0.045em]">
        Your AI workforce, ready on day one.
      </p>
      <Rules rules={STARTS} />
    </Section>
  );
}
