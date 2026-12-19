import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@repo/ui/components/collapsible";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { brands, FEATURED_BRANDS, type Logo } from "@/custom-agents-data.ts";
import { wrap } from "@/lib/layout.ts";

const grid =
  "mt-[26px] grid grid-cols-6 items-center justify-items-center gap-x-[30px] gap-y-3.5 max-[940px]:grid-cols-3 max-[560px]:grid-cols-2 max-[560px]:gap-x-3";
/** Logos sit on white, so each reads on both themes. */
const img = "h-[58px] w-full max-w-[166px] rounded-[10px] bg-white object-contain px-3 py-[5px]";

function Grid({ items, quiet }: { items: Logo[]; quiet?: boolean }) {
  return (
    <div className={grid}>
      {items.map((b) => (
        <img
          key={b.src}
          className={cn(
            img,
            quiet &&
              "opacity-75 grayscale transition-[filter,opacity] duration-200 hover:opacity-100 hover:grayscale-0 dark:opacity-100 dark:grayscale-0",
          )}
          src={b.src}
          alt={b.alt}
          height="58"
          loading="lazy"
        />
      ))}
    </div>
  );
}

/** A few logos up front and the full list of partners and customers behind a toggle. */
export function Logos() {
  const t = useTranslations("customAgents.logos");
  return (
    <section
      aria-labelledby="logos-title"
      className={cn(wrap, "py-[42px_32px] text-center max-[940px]:py-[34px_18px]")}
    >
      <h2
        id="logos-title"
        className="mb-0 text-base leading-snug font-medium tracking-[-0.02em] text-muted-foreground"
      >
        {t("title")}
      </h2>
      <Grid items={FEATURED_BRANDS.map((i) => brands[i]!)} quiet />
      <Collapsible>
        <CollapsibleTrigger className="mx-auto mt-[18px] min-h-10 text-sm">
          {t("viewAll")}
        </CollapsibleTrigger>
        <CollapsibleContent className="pb-[25px]">
          <h3 className="mt-[30px] text-[21px]">{t("partners")}</h3>
          <Grid items={brands.filter((b) => !b.customer)} />
          <h3 className="mt-[30px] text-[21px]">{t("customers")}</h3>
          <Grid items={brands.filter((b) => b.customer)} />
        </CollapsibleContent>
      </Collapsible>
    </section>
  );
}
