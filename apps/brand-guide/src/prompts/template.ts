/** A piece of a prompt: fixed text, something the brand fills in, or something the reader does. */
export type Part =
  | { kind: "text"; text: string }
  | { kind: "brand"; name: string }
  | { kind: "field"; label: string };

/** A blank to fill in. With several options it is a choice, and the first one is the default. */
export type Field = { label: string; options: string[] };

const TAG = /\{\{([^{}|]+)(?:\|([^{}]+))?\}\}/g;

/**
 * Reads the tags of a prompt. `{{Goal | fill the webinar}}` is a field with a default,
 * `{{Tone | calm ; playful}}` a choice, `{{Goal}}` repeats a field, and any other tag must be one
 * of the `brand` values.
 */
export function parseTemplate(source: string, brand: readonly string[]) {
  const parts: Part[] = [];
  const fields: Field[] = [];
  let end = 0;
  for (const match of source.matchAll(TAG)) {
    if (match.index > end) parts.push({ kind: "text", text: source.slice(end, match.index) });
    end = match.index + match[0].length;

    const name = match[1]!.trim();
    const options = match[2]?.split(";").map((option) => option.trim());
    if (options) fields.push({ label: name, options });
    if (fields.some((field) => field.label === name)) parts.push({ kind: "field", label: name });
    else if (brand.includes(name)) parts.push({ kind: "brand", name });
    else throw new Error(`Unknown tag {{${name}}}. Give it a default: {{${name} | example}}`);
  }
  if (end < source.length) parts.push({ kind: "text", text: source.slice(end) });
  return { parts, fields };
}

/** Splits a Markdown file into its `key: value` header and its body. */
export function readMarkdown(source: string) {
  const [, header = "", body = ""] =
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source) ?? [];
  const meta = Object.fromEntries(
    header.split(/\r?\n/).map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  ) as Record<string, string | undefined>;
  return { meta, body: body.trim() };
}
