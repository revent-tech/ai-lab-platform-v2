import { ExampleCard } from "@/guide/ExampleCard.tsx";
import type { ExampleGroup } from "@/guide/examples.ts";
import { Section } from "@/guide/Section.tsx";

export function ExampleSection({ group }: { group: ExampleGroup }) {
  return (
    <Section id={group.id} title={group.title} text={group.text}>
      <div className="grid grid-cols-2 items-start gap-[18px] max-[910px]:grid-cols-1">
        {group.examples.map((example) => (
          <ExampleCard key={example.name} example={example} />
        ))}
      </div>
    </Section>
  );
}
