import { CopyButton } from "@/guide/CopyButton.tsx";
import { PromptField } from "@/prompts/PromptField.tsx";
import type { Prompt } from "@/prompts/prompts.ts";
import { usePrompt } from "@/prompts/use-prompt.ts";

export function PromptCard({
  prompt,
  brand,
  withContext,
}: {
  prompt: Prompt;
  brand: Record<string, string>;
  withContext: boolean;
}) {
  const { typed, type, preview, hasContext, text } = usePrompt(prompt, brand, withContext);
  const { title, use, tool, attach, fields } = prompt;
  return (
    <article className="border-t border-border py-9">
      <div className="mb-6 flex items-start justify-between gap-5">
        <div>
          <h3 className="text-2xl tracking-[-0.03em]">{title}</h3>
          <p className="mt-1 text-lg">{use}</p>
          <p className="mt-1 text-[15px] text-muted-foreground">For: {tool}</p>
          {attach && <p className="text-[15px] text-muted-foreground">Attach: {attach}</p>}
        </div>
        <CopyButton text={text} label="Copy prompt" what={title} variant="default" />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] items-start gap-7 max-[840px]:grid-cols-1">
        <div className="grid gap-4">
          {fields.map((field) => (
            <PromptField
              key={field.label}
              field={field}
              value={typed[field.label] ?? ""}
              onChange={(value) => type(field.label, value)}
            />
          ))}
          {fields.length === 0 && (
            <p className="text-muted-foreground">Nothing to fill in. Pick an agent above.</p>
          )}
        </div>
        <div className="min-w-0 rounded-[14px] bg-secondary">
          {hasContext && (
            <p className="border-b border-border px-5 py-3 text-sm text-muted-foreground">
              {withContext
                ? "The brand context goes in front when you copy."
                : "Copied without the brand context."}
            </p>
          )}
          <div
            role="region"
            tabIndex={0}
            aria-label={`${title}: the prompt`}
            className="max-h-[440px] overflow-auto rounded-[14px] p-5 text-[15px] leading-relaxed wrap-anywhere whitespace-pre-wrap outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {preview.map((part, i) =>
              part.filled ? (
                <span key={i} className="text-info">
                  {part.text}
                </span>
              ) : (
                <span key={i}>{i === 0 ? part.text.trimStart() : part.text}</span>
              ),
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
