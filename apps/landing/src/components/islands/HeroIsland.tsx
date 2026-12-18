import { useEffect, useState, useSyncExternalStore } from "react";
import { Hero } from "@/components/Hero.tsx";
import { wrap, type Base } from "./wrap.tsx";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const query = matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** The hero owns the page's motion switch: the stylesheet pauses animations under `body.paused`. */
export default function HeroIsland(p: Base) {
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const [chosen, setChosen] = useState<boolean | null>(null);
  const paused = chosen ?? reduced;
  useEffect(() => {
    document.body.classList.toggle("paused", paused);
  }, [paused]);
  return wrap(p, <Hero paused={paused} onTogglePaused={() => setChosen(!paused)} />);
}
