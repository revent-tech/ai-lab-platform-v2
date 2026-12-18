import { Faq } from "@/components/Sections.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function FaqIsland(p: Base) {
  return wrap(p, <Faq />);
}
