import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { NativeSelect } from "@repo/ui/components/native-select";
import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { proposals } from "@/custom-agents-data.ts";
import { anchor, block, wrap } from "@/lib/layout.ts";

/** Real proposals, by industry: pick an industry, then page through its companies. */
export function Previews() {
  const t = useTranslations("customAgents.previews");
  const [industry, setIndustry] = useState(0);
  const [index, setIndex] = useState(0);
  const cards = proposals[industry]!;
  const card = cards[index]!;
  const choose = (i: number) => {
    setIndustry(i);
    setIndex(0);
  };
  const move = (delta: number) => setIndex((i) => (i + cards.length + delta) % cards.length);
  const names = (t.raw("list") as { name: string; items: string[] }[]) ?? [];
  const current = names[industry];

  return (
    <section id="previews" className={cn(wrap, block, anchor)}>
      <Badge variant="eyebrow">{t("caption")}</Badge>
      <h2 className="mb-5">{t("title")}</h2>
      <p className="max-w-[710px]">{t("text")}</p>
      <div className="mt-[42px] grid grid-cols-[30%_1fr] items-start gap-[4%] max-[940px]:grid-cols-1 max-[940px]:gap-6">
        <ToggleGroup
          aria-label={t("industries")}
          className="grid gap-[5px] max-[940px]:hidden"
          value={String(industry)}
          onValueChange={(v) => v && choose(Number(v))}
        >
          {names.map((group, i) => (
            <ToggleGroupItem
              key={group.name}
              value={String(i)}
              className="flex items-center gap-2.5 rounded-[14px] border-0 px-[18px] py-3.5 text-start text-base leading-[1.4] font-medium hover:bg-card hover:text-foreground data-[state=on]:bg-transparent data-[state=on]:bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-brand-blue)_13%,transparent),color-mix(in_srgb,var(--color-brand-purple)_14%,transparent))] data-[state=on]:text-brand"
            >
              {group.name}
              <small className="ms-auto min-w-[27px] rounded-full bg-secondary px-[5px] py-[3px] text-center text-[13px] text-muted-foreground in-data-[state=on]:bg-popover in-data-[state=on]:text-brand">
                {proposals[i]!.length}
              </small>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <label className="hidden text-[15px] font-medium max-[940px]:block">
          <span>{t("choose")}</span>
          <div className="mt-1.5">
            <NativeSelect value={industry} onChange={(e) => choose(Number(e.target.value))}>
              {names.map((group, i) => (
                <option key={group.name} value={i}>
                  {`${group.name} (${proposals[i]!.length})`}
                </option>
              ))}
            </NativeSelect>
          </div>
        </label>
        <div className="min-w-0 rounded-[30px] border border-border bg-card p-[clamp(22px,2.8vw,40px)] max-[740px]:rounded-[22px]">
          <div className="mb-[30px] overflow-hidden rounded-[15px] bg-popover shadow-[0_15px_32px_rgb(22_24_55/.09)]">
            <div dir="ltr" className="relative flex h-9 items-center gap-1.5 px-4 py-2.5">
              <i className="size-[9px] rounded-full bg-input" />
              <i className="size-[9px] rounded-full bg-input" />
              <i className="size-[9px] rounded-full bg-input" />
              <span className="absolute left-[20%] w-3/5 truncate text-center text-xs text-muted-foreground">
                {`Revent AI Lab  /  ${card.company}`}
              </span>
            </div>
            <a
              className="group relative block overflow-hidden bg-(--color-navy-900)"
              href={card.link}
              target="_blank"
              rel="noopener"
              aria-label={t("openFor", { company: card.company })}
            >
              <img
                className="block aspect-[2.13] h-auto w-full object-cover object-top transition-transform duration-[450ms] group-hover:scale-[1.035]"
                src={card.img}
                alt=""
                width="720"
                height="404"
              />
              <span className="absolute end-3.5 top-3.5 grid size-[38px] place-items-center rounded-full bg-white text-(--color-brand-indigo)">
                <PIcon name="up" />
              </span>
            </a>
          </div>
          <div aria-live="polite">
            <h3 dir="ltr" className="rtl:text-right">
              {card.company}
            </h3>
            <p className="mt-2.5 min-h-[3.1em] text-[17px]">{current?.items[index]}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Button asChild size="sm">
              <a href={card.link} target="_blank" rel="noopener">
                {t("open")}
                <PIcon name="up" />
              </a>
            </Button>
            {cards.length > 1 && (
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label={t("prev")}
                  onClick={() => move(-1)}
                >
                  <PIcon name="right" className="rotate-180 rtl:rotate-0" />
                </Button>
                <span dir="ltr" className="text-sm font-medium tabular-nums">
                  {`${index + 1} / ${cards.length}`}
                </span>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label={t("next")}
                  onClick={() => move(1)}
                >
                  <PIcon name="right" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      <a
        className="mx-auto mt-7 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
        href="#build"
      >
        {t("cta")}
        <PIcon name="right" />
      </a>
    </section>
  );
}
