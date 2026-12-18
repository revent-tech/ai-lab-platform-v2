import { Catalog } from "@/components/Catalog.tsx";
import { wrap, type Base } from "./wrap.tsx";

export default function CatalogIsland(p: Base) {
  return wrap(p, <Catalog />);
}
