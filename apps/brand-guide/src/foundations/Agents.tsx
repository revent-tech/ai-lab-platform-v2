import { agents } from "@/guide/agents.ts";
import { Section } from "@/guide/Section.tsx";

export function Agents() {
  return (
    <Section
      id="agents"
      title="Agents"
      text="Each of the 14 agents has one form and one color, the same in every language and channel. Never lend one agent's artwork to another."
    >
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-[18px]">
        {agents.map((a) => (
          <li
            key={a.slug}
            className="rounded-[22px] bg-[color-mix(in_srgb,var(--agent-accent)_12%,var(--background))] p-4 text-center"
            style={{ "--agent-accent": a.accent } as React.CSSProperties}
          >
            <img src={a.image} alt="" loading="lazy" className="mx-auto w-[130px]" />
            <b className="mt-2 block leading-snug font-semibold">{a.name}</b>
            <span lang="ar" dir="rtl" className="block text-sm">
              {a.arabic}
            </span>
            <span className="block text-[13px] text-muted-foreground">{a.form}</span>
            <a
              href={a.image}
              download={`${a.slug}.webp`}
              aria-label={`Download ${a.name} artwork`}
              className="rounded-[4px] text-[13px] underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              Download
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
