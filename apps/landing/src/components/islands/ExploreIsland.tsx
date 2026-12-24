import { ExploreCatalog } from "@/explore/ExploreCatalog.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function ExploreIsland(p: Base) {
  return wrap(p, <ExploreCatalog />);
}
