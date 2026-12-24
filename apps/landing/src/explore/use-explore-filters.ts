import { useState } from "react";
import { proAgents } from "@/pricing.ts";
import { countGroups, listAgents, type Group, type PlanFilter } from "./explore-data.ts";

/** The chosen department and plan, and the agents they leave. The list is never empty. */
export function useExploreFilters() {
  const [group, setGroup] = useState<Group>("all");
  const [plan, setPlan] = useState<PlanFilter>("all");

  function choosePlan(next: PlanFilter) {
    setPlan(next);
    // The chosen department may have no agent on the new plan.
    if (listAgents(group, next, proAgents).length === 0) setGroup("all");
  }

  return {
    group,
    setGroup,
    plan,
    choosePlan,
    groups: countGroups(plan, proAgents),
    shown: listAgents(group, plan, proAgents),
  };
}
