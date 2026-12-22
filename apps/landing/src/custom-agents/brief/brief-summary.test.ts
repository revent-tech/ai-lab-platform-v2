import { describe, expect, it } from "vitest";
import type { Quiz } from "../store.ts";
import { briefRows } from "./brief-summary.ts";

const input = {
  data: {
    name: "Sara",
    email: "sara@example.com",
    code: "AE",
    phone: "501234567",
    company: "",
    website: "",
  },
  codes: [["AE", "UAE (+971)"]] as const,
  f: (key: string) => key,
  tq: (key: string) => key,
  separator: ", ",
  answer: (key: string) => key,
};

describe("briefRows", () => {
  it("lists the filled-in details only", () => {
    expect(briefRows({ ...input, quiz: null })).toEqual([
      ["name", "Sara"],
      ["email", "sara@example.com"],
      ["phone", "+971 501234567"],
    ]);
  });

  it("adds the answered questions", () => {
    const quiz: Quiz = {
      step: 6,
      size: "smb",
      areas: ["sales", "hr"],
      pain: " Follow-ups ",
      hours: "",
      intent: "asap",
      notes: "",
    };
    expect(briefRows({ ...input, quiz }).slice(3)).toEqual([
      ["q.size", "options.size.smb"],
      ["q.areas", "options.areas.sales, options.areas.hr"],
      ["q.pain", "Follow-ups"],
      ["q.intent", "options.intent.asap"],
    ]);
  });
});
