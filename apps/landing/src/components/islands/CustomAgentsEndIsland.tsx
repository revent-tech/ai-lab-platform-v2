import { End } from "@/custom-agents/End.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function CustomAgentsEndIsland(p: Base) {
  return wrap(p, <End />);
}
