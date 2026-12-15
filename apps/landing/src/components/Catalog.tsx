import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";
import { APP_URL, agents, departments } from "../data";
import { anchor, block, buttonRow, wrap } from "../lib/layout";
import { Icon } from "./Icon";

export function Catalog({ onOpenAgent }: { onOpenAgent: (index: number) => void }) {
  const [group, setGroup] = useState(departments[0]);

  return (
    <section className={cn("bg-muted", anchor)} id="agents">
      <div className={cn(wrap, block)}>
        <Badge variant="eyebrow">Agent marketplace</Badge>
        <h2>Meet your team.</h2>
        <p>
          Choose a department to see what each agent does. Open a card for details and a link to its
          guide.
        </p>
        <div className="mt-6 mb-[34px] flex flex-wrap items-center justify-start gap-2">
          {departments.map((d) => (
            <button
              key={d}
              className="rounded-[30px] border border-input px-[17px] py-2 text-[15px] hover:bg-primary hover:text-primary-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground max-[560px]:px-3 max-[560px]:py-[7px] max-[560px]:text-sm"
              aria-pressed={d === group}
              onClick={() => setGroup(d)}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3.5 max-[950px]:grid-cols-2 max-[560px]:grid-cols-1">
          {agents.map((a, i) =>
            group === departments[0] || group === a.department ? (
              <button
                key={a.name}
                className="reveal relative rounded-[20px] bg-popover p-[22px] dark:border dark:border-border dark:hover:border-brand text-left transition-transform duration-200 hover:[transform:translateY(-4px)]"
                onClick={() => onOpenAgent(i)}
              >
                <img className="w-[70px]" draggable="false" alt="" src={`/media/${a.art}.webp`} />
                <Icon name="up" className="absolute top-6 right-[22px]" />
                <h3>{a.name}</h3>
                <p className="mt-[5px] text-base">{a.summary}</p>
              </button>
            ) : null,
          )}
        </div>
        <div className={buttonRow}>
          <Button asChild>
            <a href={`${APP_URL}/explore`}>
              Browse marketplace <Icon name="up" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={`${APP_URL}/pricing`}>Compare plans</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
