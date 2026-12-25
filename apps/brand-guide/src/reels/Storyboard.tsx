import { Section } from "@/guide/Section.tsx";
import { storyboard } from "@/reels/storyboard.ts";

export function Storyboard() {
  return (
    <Section
      id="storyboard"
      title="Storyboard"
      text="CEO Brain, 35 seconds, two short stories joined by one form. Follow its rhythm: a problem, the agent, the source, the next decision."
    >
      <ol className="grid grid-cols-4 gap-x-[18px] gap-y-9 max-[910px]:grid-cols-2">
        {storyboard.map(({ time, beat, action, still }) => (
          <li key={time}>
            <img src={still} alt="" loading="lazy" className="w-full rounded-[16px]" />
            <span className="mt-3 block text-sm text-muted-foreground tabular-nums">{time}</span>
            <b className="block text-lg leading-snug font-semibold">{beat}</b>
            <p className="mt-1 text-[15px] text-muted-foreground">{action}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
