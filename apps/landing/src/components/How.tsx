import { useState } from "react";
import { steps } from "../data";
import { Preview } from "./Preview";

export function How() {
  const [step, setStep] = useState(0);

  return (
    <section id="how" className="wrap block">
      <div>
        <b className="tag">How it works</b>
        <h2>
          Four steps to
          <br />
          your first draft.
        </h2>
        <div id="steps">
          {steps.map((s, i) => (
            <button key={s.title} aria-pressed={i === step} onClick={() => setStep(i)}>
              <span>0{i + 1}</span>
              {s.title}
              <p hidden={i !== step}>{s.copy}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="stage">
        <div id="demo">
          <Preview key={step} step={step} />
        </div>
        <small>Interactive example · Growth Officer</small>
      </div>
    </section>
  );
}
