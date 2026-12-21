import { GuideContent } from "@/guide/GuideContent.tsx";
import type { GuideSlug } from "@/data.ts";
import { wrap, type Base } from "./wrap.tsx";

export default function GuideIsland(p: Base & { slug: GuideSlug }) {
  return wrap(p, <GuideContent slug={p.slug} />);
}
