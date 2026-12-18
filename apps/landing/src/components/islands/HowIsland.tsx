import { How } from "@/components/How.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function HowIsland(p: Base) {
  return wrap(p, <How />);
}
