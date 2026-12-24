import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { agents } from "@/data.ts";
import { wrap } from "@/lib/layout.ts";
import { AgentCard } from "./AgentCard.tsx";
import { CustomAgentCard } from "./CustomAgentCard.tsx";
import { ExploreFilters } from "./ExploreFilters.tsx";
import { useExploreFilters } from "./use-explore-filters.ts";

export function ExploreCatalog() {
  const t = useTranslations("explore");
  const { shown, ...filters } = useExploreFilters();
  return (
    <section
      aria-labelledby="explore-list"
      className="bg-muted pt-14 pb-[110px] max-[780px]:pt-9 max-[780px]:pb-[68px]"
    >
      <div className={wrap}>
        <h2 id="explore-list" className="sr-only">
          {t("listTitle")}
        </h2>
        <ExploreFilters {...filters} />
        <p role="status" className="mt-6 mb-4 text-sm">
          {t("showing", { count: String(shown.length), total: String(agents.length) })}
        </p>
        <ul
          className={cn(
            "m-0 grid list-none grid-cols-3 gap-5 p-0 max-[950px]:grid-cols-2 max-[950px]:gap-3.5 max-[620px]:grid-cols-1",
            // Two columns: an odd last card takes the whole row.
            "max-[950px]:[&>li:last-child:nth-child(odd)]:col-span-full",
          )}
        >
          {shown.map((agent) => (
            <li key={agent.slug}>
              <AgentCard agent={agent} />
            </li>
          ))}
          <li className="@container">
            <CustomAgentCard />
          </li>
        </ul>
      </div>
    </section>
  );
}
