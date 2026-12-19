import { Build } from "@/custom-agents/Build.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function CustomAgentsBuildIsland(p: Base) {
  return wrap(p, <Build />);
}
