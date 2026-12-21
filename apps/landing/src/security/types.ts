import type { ReactNode } from "react";

/** The page's copy, as under `security` in the locale files. */
export type Doc = {
  eyebrow: string;
  title: string;
  lead: string;
  verified: string;
  chips: string[];
  built: { eyebrow: string; title: string; items: { title: string; paras: string[] }[] };
  lifecycle: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  subs: { eyebrow: string; title: string; intro: string; heads: string[]; rows: string[][] };
  status: {
    eyebrow: string;
    title: string;
    doneTitle: string;
    done: string[];
    nextTitle: string;
    next: string[];
    brief: string;
    download: string;
  };
  contact: { title: string; text: string; email: string };
};

export type Rich = (key: string) => ReactNode;
