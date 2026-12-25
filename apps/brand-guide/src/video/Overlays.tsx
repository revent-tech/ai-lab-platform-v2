import { Section } from "@/guide/Section.tsx";
import { CaptionSpecimen } from "@/video/CaptionSpecimen.tsx";
import { EndCard } from "@/video/EndCard.tsx";
import { LowerThirds } from "@/video/LowerThirds.tsx";

export function Overlays() {
  return (
    <Section
      id="overlays-video"
      title="Overlays"
      text="What sits on top of footage. Keep all of it inside the safe area."
    >
      <LowerThirds />
      <div className="mt-12 grid grid-cols-2 gap-[18px] max-[740px]:grid-cols-1">
        <CaptionSpecimen />
        <EndCard />
      </div>
    </Section>
  );
}
