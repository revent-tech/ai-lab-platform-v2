import { Section } from "@/guide/Section.tsx";
import { BrandContext } from "@/prompts/BrandContext.tsx";
import { PromptCard } from "@/prompts/PromptCard.tsx";
import { promptGroups } from "@/prompts/prompts.ts";
import { PromptSettings } from "@/prompts/PromptSettings.tsx";
import { usePromptSettings } from "@/prompts/use-prompt-settings.ts";

export function PromptsPage() {
  const settings = usePromptSettings();
  const { brand, withContext } = settings;
  return (
    <>
      <PromptSettings settings={settings} />
      <BrandContext brand={brand} />
      {promptGroups.map(({ id, title, text, prompts }) => (
        <Section key={id} id={`prompts-${id}`} title={title} text={text}>
          {prompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} brand={brand} withContext={withContext} />
          ))}
        </Section>
      ))}
    </>
  );
}
