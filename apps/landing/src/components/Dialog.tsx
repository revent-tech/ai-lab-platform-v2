import { useEffect, useRef, type CSSProperties } from "react";
import { APP_URL, agents, steps, tones } from "../data";
import { Icon, Svg } from "./Icon";
import { Preview } from "./Preview";

export type DialogContent =
  | { kind: "agent"; index: number }
  | { kind: "tour"; step: number }
  | null;

type Props = {
  content: DialogContent;
  onChange: (content: DialogContent) => void;
};

export function AppDialog({ content, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const forwardRef = useRef<HTMLButtonElement>(null);
  const tourStep = content?.kind === "tour" ? content.step : -1;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (content && !dialog.open) dialog.showModal();
    if (!content && dialog.open) dialog.close();
  }, [content]);

  useEffect(() => {
    if (tourStep >= 0) forwardRef.current?.focus();
  }, [tourStep]);

  const close = () => onChange(null);

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          close();
      }}
    >
      <button aria-label="Close" id="close" className="circle" onClick={close}>
        <Icon name="close" />
      </button>
      <div id="modal">
        {content?.kind === "agent" && <AgentDetails index={content.index} />}
        {content?.kind === "tour" && (
          <>
            <b className="tag">Product tour · {content.step + 1} of 4</b>
            <h3>{steps[content.step]?.title}</h3>
            <p>{steps[content.step]?.copy}</p>
            <div className="example">
              <Preview key={content.step} step={content.step} />
            </div>
            <div className="buttons">
              <button
                onClick={() =>
                  content.step ? onChange({ kind: "tour", step: content.step - 1 }) : close()
                }
              >
                {content.step ? "Back" : "Exit tour"}
              </button>
              <button
                ref={forwardRef}
                className="btn small"
                onClick={() =>
                  content.step === 3 ? close() : onChange({ kind: "tour", step: content.step + 1 })
                }
              >
                {content.step === 3 ? "Finish tour" : "Next"}
                <Svg name="right" />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

function AgentDetails({ index }: { index: number }) {
  const a = agents[index];
  if (!a) return null;
  return (
    <>
      <div className="art" style={{ "--tone": tones[a.art] } as CSSProperties}>
        <img draggable="false" alt="" src={`/media/${a.art}.webp`} />
      </div>
      <b className="tag">{a.department}</b>
      <h3>{a.name}</h3>
      <p>{a.description}</p>
      <a className="btn" href={`${APP_URL}/agents/${a.slug}`}>
        Explore {a.name} <Svg name="up" />
      </a>
    </>
  );
}
