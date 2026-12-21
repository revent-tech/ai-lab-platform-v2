/** The sample screen beside a walkthrough step. Each step fills in the parts it shows. */
export type Mock = {
  label: string;
  title: string;
  text?: string;
  rows?: { term: string; detail: string }[];
  post?: { en: string; ar: string };
  stats?: { label: string; value: string }[];
  next?: { label: string; text: string };
  note?: string;
};

/** A guide's copy, as under `guides.<slug>` in the locale files. */
export type Guide = {
  summary: string;
  setup: string;
  workflow: {
    eyebrow: string;
    title: string;
    body: string;
    steps: { tab: string; title: string; body: string; mock: Mock }[];
  };
  audience: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  connections: {
    eyebrow: string;
    title: string;
    body: string;
    items: { title: string; body: string }[];
  };
  plans: { eyebrow: string; title: string; free: string; pro: string; max: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  end: { title: string; body: string; cta: string };
};
