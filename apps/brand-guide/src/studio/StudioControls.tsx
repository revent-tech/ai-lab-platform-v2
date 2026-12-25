import { Button } from "@repo/ui/components/button";
import { Field, FieldHint } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { Textarea } from "@repo/ui/components/textarea";
import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { agents } from "@/guide/agents.ts";
import { type FormatId, FORMATS } from "@/studio/formats.ts";
import { generalPresets, spotlightPresets } from "@/studio/presets.ts";
import type { Studio } from "@/studio/use-studio.ts";

const PRESET_GROUPS = [
  ["General", generalPresets],
  ["Agent spotlights", spotlightPresets],
] as const;

export function StudioControls({ studio }: { studio: Studio }) {
  const { preset, design, edited, open, edit, restore } = studio;
  return (
    <div className="grid gap-5">
      <Field>
        <Label htmlFor="studio-campaign">Campaign</Label>
        <NativeSelect
          id="studio-campaign"
          value={preset.id}
          onChange={(event) => open(event.target.value)}
        >
          {PRESET_GROUPS.map(([name, items]) => (
            <optgroup key={name} label={name}>
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          ))}
        </NativeSelect>
      </Field>
      <Field>
        <Label htmlFor="studio-format">Format</Label>
        <NativeSelect
          id="studio-format"
          value={design.format}
          onChange={(event) => edit({ format: event.target.value as FormatId })}
        >
          {FORMATS.map(({ id, name, width, height }) => (
            <option key={id} value={id}>
              {name}, {width} × {height}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field>
        <Label htmlFor="studio-artwork">Artwork</Label>
        <NativeSelect
          id="studio-artwork"
          value={design.artwork}
          disabled={preset.locked}
          aria-describedby={preset.locked ? "studio-artwork-hint" : undefined}
          onChange={(event) => edit({ artwork: event.target.value })}
        >
          {agents.map(({ slug, name, form }) => (
            <option key={slug} value={slug}>
              {name}, {form.toLowerCase()}
            </option>
          ))}
        </NativeSelect>
        {preset.locked && (
          <FieldHint id="studio-artwork-hint">
            Fixed, because this campaign is about one agent.
          </FieldHint>
        )}
      </Field>
      <ToggleGroup
        aria-label="Theme of the graphic"
        value={design.dark ? "dark" : "light"}
        onValueChange={(value) => value && edit({ dark: value === "dark" })}
      >
        <ToggleGroupItem value="light">Light</ToggleGroupItem>
        <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
      </ToggleGroup>
      <Field>
        <Label htmlFor="studio-headline">Headline</Label>
        <Textarea
          id="studio-headline"
          dir="auto"
          rows={3}
          maxLength={85}
          value={design.headline}
          onChange={(event) => edit({ headline: event.target.value })}
        />
      </Field>
      <Field>
        <Label htmlFor="studio-text">Supporting line</Label>
        <Textarea
          id="studio-text"
          dir="auto"
          rows={3}
          maxLength={145}
          value={design.text}
          onChange={(event) => edit({ text: event.target.value })}
        />
      </Field>
      <Field>
        <Label htmlFor="studio-action">Call to action</Label>
        <Input
          id="studio-action"
          dir="auto"
          maxLength={36}
          value={design.action}
          onChange={(event) => edit({ action: event.target.value })}
        />
      </Field>
      <Button variant="outline" size="sm" disabled={!edited} onClick={restore}>
        Restore this campaign
      </Button>
    </div>
  );
}
