import { useState } from "react";
import { APP_URL, agents, departments } from "../data";
import { Icon, Svg } from "./Icon";

export function Catalog({ onOpenAgent }: { onOpenAgent: (index: number) => void }) {
  const [group, setGroup] = useState(departments[0]);

  return (
    <section className="catalog" id="agents">
      <div className="wrap block">
        <b className="tag">Agent marketplace</b>
        <h2>Meet your team.</h2>
        <p>
          Choose a department to see what each agent does. Open a card for details and a link to its
          guide.
        </p>
        <div id="filters">
          {departments.map((d) => (
            <button key={d} aria-pressed={d === group} onClick={() => setGroup(d)}>
              {d}
            </button>
          ))}
        </div>
        <div id="list">
          {agents.map((a, i) =>
            group === departments[0] || group === a.department ? (
              <button key={a.name} className="item" onClick={() => onOpenAgent(i)}>
                <img draggable="false" alt="" src={`/media/${a.art}.webp`} />
                <i>
                  <Svg name="up" />
                </i>
                <h3>{a.name}</h3>
                <p>{a.summary}</p>
              </button>
            ) : null,
          )}
        </div>
        <div className="buttons">
          <a className="btn" href={`${APP_URL}/explore`}>
            Browse marketplace <Icon name="up" />
          </a>
          <a className="btn light" href={`${APP_URL}/pricing`}>
            Compare plans
          </a>
        </div>
      </div>
    </section>
  );
}
