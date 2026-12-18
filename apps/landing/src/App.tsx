import { useEffect, useState, useSyncExternalStore } from "react";
import { Catalog } from "./components/Catalog";
import { AppDialog, type DialogState } from "./components/Dialog";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { How } from "./components/How";
import {
  Brief,
  Directory,
  End,
  Faq,
  Footer,
  Founders,
  Integrations,
  Language,
  Overview,
  Tour,
  Trust,
  Updates,
} from "./components/Sections";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const query = matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

function App() {
  const [dialog, setDialog] = useState<DialogState>(null);
  // The visitor's own choice, once made; until then the reduced-motion setting decides. The
  // server and the first client render both see "not reduced", so hydration matches.
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const [chosen, setChosen] = useState<boolean | null>(null);
  const paused = chosen ?? reducedMotion;

  // The stylesheet pauses every animation under `body.paused`.
  useEffect(() => {
    document.body.classList.toggle("paused", paused);
  }, [paused]);

  // Arriving with a section hash, such as /#agents from the pricing page: the browser looked
  // for the section before React rendered it, so go there now.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div id="top">
      <Header />
      <main>
        <Hero paused={paused} onTogglePaused={() => setChosen(!paused)} />
        <Overview onStartTour={() => setDialog({ kind: "tour", step: 0 })} />
        <Catalog />
        <Tour />
        <How />
        <Language />
        <Trust />
        <Integrations />
        <Brief />
        <Updates />
        <Founders />
        <Faq />
        <End />
      </main>
      <Directory />
      <Footer />
      <AppDialog content={dialog} onChange={setDialog} />
    </div>
  );
}

export default App;
