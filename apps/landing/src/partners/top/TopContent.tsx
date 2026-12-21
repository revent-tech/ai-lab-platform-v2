import { useState } from "react";
import { Overview } from "@/components/marketing/Overview.tsx";
import { Hero } from "../hero/Hero.tsx";
import { BenefitsSection } from "./BenefitsSection.tsx";
import { FilmSection } from "./FilmSection.tsx";
import { HowSection } from "./HowSection.tsx";

/** Hero, how it works, tiers and the overview video. */
export function TopContent() {
  const [playing, setPlaying] = useState(false);
  const watch = () => setPlaying(true);
  return (
    <>
      <Hero onWatch={watch} />
      <HowSection />
      <BenefitsSection />
      <FilmSection onWatch={watch} />
      <Overview ns="partners.film" open={playing} onOpenChange={setPlaying} />
    </>
  );
}
