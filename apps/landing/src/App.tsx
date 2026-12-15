import { useEffect, useState } from "react";
import { Catalog } from "./components/Catalog";
import { AppDialog, type DialogContent } from "./components/Dialog";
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

function App() {
  const [dialog, setDialog] = useState<DialogContent>(null);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // The stylesheet pauses every animation under `body.paused`.
  useEffect(() => {
    document.body.classList.toggle("paused", paused);
  }, [paused]);

  const openAgent = (index: number) => setDialog({ kind: "agent", index });

  return (
    <div id="top">
      <Header />
      <main>
        <Hero paused={paused} onTogglePaused={() => setPaused((p) => !p)} onOpenAgent={openAgent} />
        <Overview onStartTour={() => setDialog({ kind: "tour", step: 0 })} />
        <Catalog onOpenAgent={openAgent} />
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
