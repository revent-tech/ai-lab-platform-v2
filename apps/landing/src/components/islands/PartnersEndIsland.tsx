import { EndContent } from "@/partners/EndContent.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function PartnersEndIsland(p: Base) {
  return wrap(p, <EndContent />);
}
