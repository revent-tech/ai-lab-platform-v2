import { SecurityContent } from "@/security/SecurityContent.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function SecurityIsland(p: Base) {
  return wrap(p, <SecurityContent />);
}
