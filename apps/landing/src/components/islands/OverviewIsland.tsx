import { Overview } from "@/components/sections/Overview.tsx";
import { OPEN_TOUR, wrap, type Base } from "./wrap.tsx";

export default function OverviewIsland(p: Base) {
  return wrap(p, <Overview onStartTour={() => window.dispatchEvent(new Event(OPEN_TOUR))} />);
}
