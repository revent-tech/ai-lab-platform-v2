import { PricingContent } from "@/pricing/PricingContent.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function PricingIsland(p: Base) {
  return wrap(p, <PricingContent />);
}
