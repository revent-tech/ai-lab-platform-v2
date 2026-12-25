import { Checklist } from "@/guide/Checklist.tsx";
import { Section } from "@/guide/Section.tsx";

const CHECKS = [
  "The offer, price and number of agents match the live site.",
  "No time savings, results or guarantees that nobody has measured.",
  "The link opens the page the post talks about.",
  "The artwork belongs to the agent that is named.",
  "The logo is an original file, with its clear space.",
  "Every image has alt text.",
  "An in-market Arabic writer has read the Arabic.",
];

export function BeforePublishing() {
  return (
    <Section
      id="before-publishing"
      title="Before publishing"
      text="Go through this for every post, email and film, however it was made."
    >
      <Checklist items={CHECKS} />
    </Section>
  );
}
