import { Header } from "@/components/Header.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function HeaderIsland(p: Base) {
  return wrap(p, <Header />);
}
