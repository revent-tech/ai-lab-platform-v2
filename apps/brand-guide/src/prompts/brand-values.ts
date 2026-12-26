import tokens from "@kit/Source/brand-tokens.json";
import { type Agent, agents } from "@/guide/agents.ts";
import type { Locale } from "@/guide/locale.ts";
import brandContext from "@/prompts/context/brand.md?raw";
import visualContext from "@/prompts/context/visual.md?raw";

const { color } = tokens;

/** Only the colors a brief needs, by the names the guide uses. */
const colors = [
  `Indigo ${color["brand-indigo"]} for buttons and links on light surfaces`,
  `Midnight ${color["navy-950"]} and navy ${color["navy-900"]} for dark surfaces`,
  `Ink ${tokens.semantic.light["text-primary"]} for text on white, and white for text on midnight`,
  `Brand gradient, in this order: teal ${color["brand-teal"]}, blue ${color["brand-blue"]} at 40%, purple ${color["brand-purple"]} at 71%, magenta ${color["brand-magenta"]}`,
]
  .map((line) => `- ${line}`)
  .join("\n");

const agentList = agents
  .map((a) => `- ${a.name} (${a.arabic}), ${a.team}: ${a.summary}`)
  .join("\n");

const LANGUAGE = {
  en: "Write in English: plain words, sentence case, no exclamation marks.",
  ar: "Write in Arabic: modern standard Arabic that reads naturally in the GCC, written fresh and not translated word for word. Keep product names such as Revent AI Lab in Latin letters. Mark the result as a draft for a local writer to review.",
};

const fill = (text: string) =>
  text.trim().replace("{{colors}}", colors).replace("{{agents}}", agentList);

/** The brand's side of every prompt, for the chosen agent and language. */
export const brandValues = (agent: Agent, language: Locale): Record<string, string> => ({
  brand: fill(brandContext),
  visual: fill(visualContext),
  colors,
  language: LANGUAGE[language],
  agent: agent.name,
  "agent arabic": agent.arabic,
  "agent team": agent.team,
  "agent summary": agent.summary,
  "agent form": agent.form.toLowerCase(),
  "agent color": agent.accent,
  "agent url": agent.url,
});

export const brandTags = Object.keys(brandValues(agents[0]!, "en"));
