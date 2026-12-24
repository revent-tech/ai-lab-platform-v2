import { useTranslations } from "use-intl";
import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { pricingAvailable } from "@/pricing.ts";
import { planFilters, type Group, type PlanFilter } from "./explore-data.ts";

type Props = {
  group: Group;
  setGroup: (group: Group) => void;
  plan: PlanFilter;
  choosePlan: (plan: PlanFilter) => void;
  groups: { group: Group; count: number }[];
};

/** Plan switch and department chips. A department with no agent on the plan is disabled. */
export function ExploreFilters({ group, setGroup, plan, choosePlan, groups }: Props) {
  const t = useTranslations("explore");
  const tDepartments = useTranslations("departments");
  return (
    <div className="flex flex-col items-start gap-5">
      {pricingAvailable && (
        <ToggleGroup
          variant="segmented"
          aria-label={t("planFilter")}
          value={plan}
          onValueChange={(v) => v && choosePlan(v as PlanFilter)}
        >
          {planFilters.map((value) => (
            <ToggleGroupItem key={value} value={value}>
              {t(`plans.${value}`)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <ToggleGroup
        className="justify-start"
        aria-label={t("departmentFilter")}
        value={group}
        onValueChange={(v) => v && setGroup(v as Group)}
      >
        {groups.map(({ group: value, count }) => (
          <ToggleGroupItem
            key={value}
            value={value}
            disabled={count === 0}
            className="disabled:pointer-events-none disabled:opacity-45"
          >
            {tDepartments(value)}
            <span className="ms-2 text-[13px] tabular-nums opacity-75">{count}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
