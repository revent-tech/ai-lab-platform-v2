import { Faq } from "@/components/sections/Faq.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function FaqIsland(p: Base) {
  return wrap(p, <Faq />);
}
