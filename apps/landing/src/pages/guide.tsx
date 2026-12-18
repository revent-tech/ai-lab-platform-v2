import { GuidePage } from "../GuidePage.tsx";
import { isGuide } from "../lib/guides.ts";
import { mount } from "../mount.tsx";

// Every guide shares this entry; the agent comes from the path, /agents/<slug> or /ar/agents/<slug>.
const slug = location.pathname.match(/\/agents\/([^/]+)/)?.[1] ?? "";
if (!isGuide(slug)) throw new Error(`No guide for "${slug}": add it to guides in src/data.ts`);

mount(<GuidePage slug={slug} />);
