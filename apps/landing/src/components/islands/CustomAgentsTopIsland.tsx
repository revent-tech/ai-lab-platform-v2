import { TopContent } from "@/custom-agents/TopContent.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function CustomAgentsTopIsland(p: Base) {
  return wrap(p, <TopContent />);
}
