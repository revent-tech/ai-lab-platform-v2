import { Section } from "@/guide/Section.tsx";

const LINES = [
  ["Begin with a task", "Turn a launch brief into a week of posts."],
  ["Say what the agent uses", "Customer Copilot drafts answers from your FAQs and policies."],
  ["Show who decides", "Read the draft, check the details and approve it when you're ready."],
  ["End with one next step", "Watch the tour."],
] as const;

export function Voice() {
  return (
    <Section
      id="voice"
      title="Voice"
      text="Give the reader one job, a result they can picture and one next step. Check offers, prices and agent counts before use, and leave out time savings nobody has measured."
    >
      <dl>
        {LINES.map(([rule, sample]) => (
          <div
            key={rule}
            className="grid grid-cols-[1fr_1.4fr] gap-x-10 gap-y-1 border-t border-border py-5 first:border-0 max-[740px]:grid-cols-1"
          >
            <dt className="text-lg font-semibold">{rule}</dt>
            <dd className="text-lg text-muted-foreground">“{sample}”</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
