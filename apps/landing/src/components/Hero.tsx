import { useRef, useState, type CSSProperties } from "react";
import { APP_URL, featuredAgents, tones } from "../data";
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
      className="hero"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const next = move(deck.current + (e.key === "ArrowRight" ? 1 : -1));
        cardRefs.current[next]?.focus({ preventScroll: true });
      }}
    >
      <a className="news" href="#agents">
        <span></span>14 AI agents available <Icon name="next" />
      </a>
      <h1>
        Your AI workforce,
        <br />
        <em>ready on day one.</em>
      </h1>
      <p>
        Connect your tools and put AI agents to work across sales,
        <br className="wide" /> marketing, HR, and more. You stay in control.
      </p>
      <div className="buttons">
        <a className="btn" href={`${APP_URL}/signup`}>
          Get started <Icon name="right" />
        </a>
        <a className="btn light" href="#tour">
          <Icon name="play" />
          Watch the tour
        </a>
      </div>
      <div
        id="deck"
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
        <div id="cards">
          {featuredAgents.map((a, i) => {
            const pos = deck.pos[i] ?? 0;
            return (
              <button
                key={a.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="card"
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
                <span>
                  <i>
                    <Svg name={a.icon} />
                  </i>
                  {a.department}
                  <i>
                    <Svg name="up" />
                  </i>
                </span>
                <img draggable="false" alt="" src={`/media/${a.art}.webp`} />
                <strong>{a.name}</strong>
              </button>
            );
          })}
        </div>
      </div>
      <div className="controls">
        <button
          className="circle"
          id="prev"
          aria-label="Previous agent"
          onClick={() => move(deck.current - 1)}
        >
          <Icon name="left" />
        </button>
        <div id="dots">
          {featuredAgents.map((a, i) => (
            <button
              key={a.name}
              aria-label={`Center ${a.name}`}
              aria-current={(deck.pos[i] ?? 0) === 0}
              onClick={() => move(i)}
            />
          ))}
        </div>
        <button
          className="circle"
          id="next"
          aria-label="Next agent"
          onClick={() => move(deck.current + 1)}
        >
          <Icon name="right" />
        </button>
        <button
          id="motion"
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={onTogglePaused}
        >
          <Svg name={paused ? "play" : "pause"} />
        </button>
      </div>
    </section>
  );
}
