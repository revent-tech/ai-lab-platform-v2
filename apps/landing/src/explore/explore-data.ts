import { agents, departments, type AgentSlug } from "@/data.ts";

export const planFilters = ["all", "free", "pro"] as const;
export type PlanFilter = (typeof planFilters)[number];
export type Group = (typeof departments)[number];

/** The agents a department and plan choice leaves, in the site's order. */
export const listAgents = (group: Group, plan: PlanFilter, pro: readonly AgentSlug[]) =>
  agents.filter(
    (a) =>
      (group === "all" || a.department === group) &&
      (plan === "all" || pro.includes(a.slug) === (plan === "pro")),
  );

/** Each department with how many agents it has on the chosen plan. */
export const countGroups = (plan: PlanFilter, pro: readonly AgentSlug[]) =>
  departments.map((group) => ({ group, count: listAgents(group, plan, pro).length }));
