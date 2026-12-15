import { useRef, useState, type CSSProperties } from "react";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { APP_URL, featuredAgents, tones } from "../data";
import { buttonRow } from "../lib/layout";
import { Icon, Svg } from "./Icon";

const COUNT = featuredAgents.length;

/** Position of each card relative to the centered one, in the range -3..3. */
const positions = (current: number) =>
  featuredAgents.map((_, i) => ((i - current + 10) % COUNT) - 3);

type Props = {
  paused: boolean;
  onTogglePaused: () => void;
  onOpenAgent: (index: number) => void;
};

export function Hero({ paused, onTogglePaused, onOpenAgent }: Props) {
  const [deck, setDeck] = useState(() => ({
    current: 0,
    pos: positions(0),
    jump: featuredAgents.map(() => false),
  }));
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<number | null>(null);
  const swallowClick = useRef(false);

  function move(n: number) {
    const current = (n + COUNT) % COUNT;
    setDeck((prev) => {
      const pos = positions(current);
      // Cards wrapping around the ends skip their transition.
      return { current, pos, jump: pos.map((p, i) => Math.abs(p - (prev.pos[i] ?? 0)) > 3) };
    });
    return current;
  }

  return (
    <section
      className="relative isolate overflow-hidden pt-[clamp(50px,5vw,86px)] dark:bg-[radial-gradient(ellipse_at_50%_58%,color-mix(in_srgb,var(--color-brand-purple)_14%,transparent),transparent_66%)] pb-[42px] text-center before:absolute before:inset-0 before:-z-[2] before:bg-[radial-gradient(var(--text-muted)_.85px,transparent_1px)] before:bg-size-[18px_18px] before:bg-center before:content-[''] before:[mask-image:linear-gradient(transparent_8%,rgb(22_24_55/.28)_62%,transparent_97%)] max-[780px]:pt-[52px]"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const next = move(deck.current + (e.key === "ArrowRight" ? 1 : -1));
        cardRefs.current[next]?.focus({ preventScroll: true });
      }}
    >
      <Badge asChild className="mx-auto flex">
        <a href="#agents">
          14 AI agents available <Icon name="next" />
        </a>
      </Badge>
      <h1 className="mx-auto mt-[26px] mb-[23px] text-[clamp(68px,7.25vw,116px)] leading-[1.065] tracking-[-0.035em] max-[780px]:text-[9.6vw] max-[560px]:mt-6 max-[560px]:mb-[19px] max-[560px]:text-[10.1vw] max-[560px]:leading-[1.04]">
        Your AI workforce,
        <br />
        <em className="bg-(image:--gradient-brand) bg-clip-text px-[.06em] text-transparent not-italic dark:brightness-[1.28] dark:saturate-[.86] forced-colors:text-[CanvasText]">
          ready on day one.
        </em>
      </h1>
      <p className="text-[clamp(18px,1.42vw,22px)] leading-[1.46] max-[780px]:mx-auto max-[780px]:max-w-[85%] max-[780px]:text-[17px] max-[560px]:max-w-[90%] max-[560px]:text-base">
        Connect your tools and put AI agents to work across sales,
        <br className="max-[780px]:hidden" /> marketing, HR, and more. You stay in control.
      </p>
      <div className={buttonRow}>
        <Button asChild>
          <a href={`${APP_URL}/signup`}>
            Get started <Icon name="right" />
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href="#tour">
            <Icon name="play" />
            Watch the tour
          </a>
        </Button>
      </div>
      <div
        className="relative mx-auto mt-14 mb-5 h-[calc(var(--w)*1.32)] touch-pan-y [--w:clamp(205px,17.3vw,302px)] max-[950px]:[--w:195px] max-[780px]:mt-[46px] max-[780px]:[--w:clamp(176px,46vw,214px)]"
        role="region"
        aria-label="Featured agents"
        aria-roledescription="carousel"
        tabIndex={0}
        onPointerDown={(e) => {
          swipeStart.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (start == null || Math.abs(e.clientX - start) <= 40) return;
          move(deck.current + Math.sign(start - e.clientX));
          swallowClick.current = true;
          setTimeout(() => {
            swallowClick.current = false;
          }, 400);
        }}
        onClickCapture={(e) => {
          if (!swallowClick.current) return;
          swallowClick.current = false;
          e.stopPropagation();
        }}
      >
        {featuredAgents.map((a, i) => {
          const pos = deck.pos[i] ?? 0;
          return (
            <button
              key={a.name}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute top-0 left-1/2 flex h-[calc(var(--w)*1.255)] w-(--w) flex-col items-stretch justify-between rounded-[calc(var(--w)*.105)] border border-[rgb(22_24_55/.04)] bg-[color-mix(in_srgb,var(--tone)_24%,white)] dark:border-[color-mix(in_srgb,var(--tone)_36%,var(--background))] dark:bg-[radial-gradient(ellipse_at_50%_58%,color-mix(in_srgb,var(--tone)_27%,var(--background)),color-mix(in_srgb,var(--tone)_10%,var(--background)))] dark:hover:border-(--tone) p-[calc(var(--w)*.075)] shadow-[0_5px_8px_rgb(22_24_55/.02)] select-none [transform:translate(-50%)_translate(calc(var(--pos)*108%),calc(var(--sq)*-3.6%))_rotate(calc(var(--pos)*-5deg))] [transition:translate_.24s,transform_.65s_cubic-bezier(.22,.75,.22,1),opacity_.45s,box-shadow_.3s] hover:shadow-[0_16px_32px_rgb(22_24_55/.07)] hover:[translate:0_-10px] focus-visible:shadow-[0_16px_32px_rgb(22_24_55/.07)] focus-visible:[translate:0_-10px]"
              tabIndex={pos === 0 ? 0 : -1}
              style={
                {
                  "--tone": tones[a.art],
                  "--delay": `-${i * 1.71}s`,
                  "--pos": pos,
                  "--sq": pos ** 2,
                  transition: deck.jump[i] ? "none" : undefined,
                } as CSSProperties
              }
              onClick={() => onOpenAgent(i)}
            >
              <span className="flex items-center gap-1.5 text-[clamp(13px,1vw,17px)] font-medium max-[950px]:gap-1 max-[950px]:text-xs max-[560px]:text-[11px] max-[365px]:text-[10px]">
                <Icon name={a.icon} />
                {a.department}
                <Icon name="up" className="ml-auto text-lg" />
              </span>
              <img
                className="pointer-events-none absolute top-[18%] left-[11.5%] w-[77%] animate-float drop-shadow-[0_13px_7px_rgb(22_24_55/.11)] [animation-delay:var(--delay)]"
                draggable="false"
                alt=""
                src={`/media/${a.art}.webp`}
              />
              <strong className="text-left font-heading text-[calc(var(--w)*.084)] font-medium tracking-[-0.03em] whitespace-nowrap max-[560px]:text-[calc(var(--w)*.083)]">
                {a.name}
              </strong>
            </button>
          );
        })}
      </div>
      <div className="relative mx-auto flex w-fit items-center justify-center gap-[18px]">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous agent"
          onClick={() => move(deck.current - 1)}
        >
          <Icon name="left" />
        </Button>
        <div className="flex items-center justify-center gap-[7px]">
          {featuredAgents.map((a, i) => (
            <button
              key={a.name}
              className="grid h-6 place-items-center before:size-[7px] before:rounded-lg before:bg-input dark:before:bg-(--text-muted) before:transition-all before:duration-300 before:content-[''] aria-[current=true]:before:w-5 aria-[current=true]:before:bg-foreground"
              aria-label={`Center ${a.name}`}
              aria-current={(deck.pos[i] ?? 0) === 0}
              onClick={() => move(i)}
            />
          ))}
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next agent"
          onClick={() => move(deck.current + 1)}
        >
          <Icon name="right" />
        </Button>
        <button
          className="absolute left-[calc(100%+14px)] text-muted-foreground"
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={onTogglePaused}
        >
          <Svg name={paused ? "play" : "pause"} />
        </button>
      </div>
    </section>
  );
}
