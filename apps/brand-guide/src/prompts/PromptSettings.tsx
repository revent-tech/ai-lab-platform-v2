import { Button } from "@repo/ui/components/button";
import { Field, FieldHint } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { Switch } from "@repo/ui/components/switch";
import { agents } from "@/guide/agents.ts";
import type { Locale } from "@/guide/locale.ts";
import type { PromptSettingsState } from "@/prompts/use-prompt-settings.ts";

/** What all the prompts on the page share. */
export function PromptSettings({ settings }: { settings: PromptSettingsState }) {
  const { agent, setSlug, language, setLanguage, withContext, setWithContext } = settings;
  return (
    <div className="mb-14 grid grid-cols-[auto_1fr_1fr_1.3fr] items-center gap-6 rounded-[22px] border border-border p-6 dark:bg-card max-[910px]:grid-cols-1">
      <div className="grid justify-items-center gap-1 max-[910px]:justify-items-start">
        <img src={agent.image} alt="" className="w-[84px]" />
        <Button asChild variant="link" className="h-auto p-0 text-sm">
          <a href={agent.image} download={`${agent.slug}.webp`}>
            Download artwork
          </a>
        </Button>
      </div>
      <Field>
        <Label htmlFor="prompt-agent">Agent</Label>
        <NativeSelect
          id="prompt-agent"
          value={agent.slug}
          onChange={(event) => setSlug(event.target.value)}
        >
          {agents.map(({ slug, name }) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field>
        <Label htmlFor="prompt-language">Language of the result</Label>
        <NativeSelect
          id="prompt-language"
          value={language}
          onChange={(event) => setLanguage(event.target.value as Locale)}
        >
          <option value="en">English</option>
          <option value="ar">Arabic</option>
        </NativeSelect>
      </Field>
      <div className="flex items-start gap-3">
        <Switch
          id="prompt-context"
          checked={withContext}
          onCheckedChange={setWithContext}
          aria-describedby="prompt-context-hint"
        />
        <div>
          <Label htmlFor="prompt-context">Include the brand context</Label>
          <FieldHint id="prompt-context-hint">
            Turn it off if your assistant already has it in its project instructions.
          </FieldHint>
        </div>
      </div>
    </div>
  );
}
