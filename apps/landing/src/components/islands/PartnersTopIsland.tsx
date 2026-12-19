import { TopContent } from "@/partners/TopContent.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function PartnersTopIsland(p: Base) {
  return wrap(p, <TopContent />);
}
