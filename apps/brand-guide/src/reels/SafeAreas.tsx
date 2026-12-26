import square from "@kit/Campaigns/Web/11-Team.jpg";
import cover from "@kit/Reels/CEO-Brain-cover.jpg";
import safeLandscape from "@kit/Reels/safe-landscape.png";
import safePortrait from "@kit/Reels/safe-portrait.png";
import safeSquare from "@kit/Reels/safe-square.png";
import landscape from "@landing/tour/en-dark.jpg";
import { Button } from "@repo/ui/components/button";
import { Section } from "@/guide/Section.tsx";

const AREAS = [
  {
    name: "Portrait",
    size: "1080 × 1920",
    inset: "14% top, 20% bottom, 6% sides. Keep words between x 65 and 1015, y 269 and 1536.",
    image: cover,
    overlay: safePortrait,
    file: "safe-portrait.png",
    box: "w-[220px]",
  },
  {
    name: "Square",
    size: "1080 × 1080",
    inset: "8% top, 10% bottom, 6% sides",
    image: square,
    overlay: safeSquare,
    file: "safe-square.png",
    box: "w-[300px]",
  },
  {
    name: "Landscape",
    size: "1920 × 1080",
    inset: "6% top, 8% bottom, 5% sides",
    image: landscape,
    overlay: safeLandscape,
    file: "safe-landscape.png",
    box: "w-[440px]",
  },
];

export function SafeAreas() {
  return (
    <Section
      id="safe-areas"
      title="Safe areas"
      text="Lay the overlay over the edit at full size, keep words and logos inside the line, and hide it before export."
    >
      <ul className="flex flex-wrap items-start gap-8">
        {AREAS.map(({ name, size, inset, image, overlay, file, box }) => (
          <li key={name} className={`${box} max-w-full`}>
            <div className="relative overflow-hidden rounded-[12px]">
              <img src={image} alt="" className="block w-full" />
              <img src={overlay} alt={`${name} safe area`} className="absolute inset-0 size-full" />
            </div>
            <b className="mt-3 block font-semibold">
              {name}, {size}
            </b>
            <p className="mb-3 text-[15px] text-muted-foreground">{inset}</p>
            <Button asChild variant="outline" size="sm">
              <a href={overlay} download={file}>
                Download overlay
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
