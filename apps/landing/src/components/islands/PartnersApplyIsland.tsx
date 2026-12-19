import { ApplyContent } from "@/partners/ApplyContent.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function PartnersApplyIsland(p: Base) {
  return wrap(p, <ApplyContent />);
}
