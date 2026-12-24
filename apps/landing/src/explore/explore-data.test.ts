import { describe, expect, it } from "vitest";
import { agents, departments } from "../data.ts";
import { countGroups, listAgents } from "./explore-data.ts";

const pro = ["sales-officer", "ceo-brain"] as const;
const slugs = (...args: Parameters<typeof listAgents>) => listAgents(...args).map((a) => a.slug);

describe("listAgents", () => {
  it("lists every agent when nothing is filtered", () => {
    expect(listAgents("all", "all", pro)).toEqual(agents);
  });

  it("filters by department and by plan", () => {
    expect(slugs("sales", "all", pro)).toEqual(["sales-officer"]);
    expect(slugs("all", "pro", pro)).toEqual([...pro]);
    expect(slugs("all", "free", pro)).toHaveLength(agents.length - pro.length);
    expect(slugs("sales", "free", pro)).toEqual([]);
  });
});

describe("countGroups", () => {
  it("counts each department on the chosen plan", () => {
    const counts = countGroups("pro", pro);
    expect(counts.map((c) => c.group)).toEqual([...departments]);
    expect(counts.filter((c) => c.count > 0)).toEqual([
      { group: "all", count: 2 },
      { group: "leadership", count: 1 },
      { group: "sales", count: 1 },
    ]);
  });
});
