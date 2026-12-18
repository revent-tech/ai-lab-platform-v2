/**
 * Arabic is mandatory: every message in src/locales/en.json must exist in src/locales/ar.json, and
 * the other way round, with the same placeholders ({name}) and tags (<link>). Runs before
 * type checks and builds, so an incomplete translation cannot ship.
 */
import { readFileSync } from "node:fs";

type Tree = { [key: string]: string | Tree };

const load = (locale: string) =>
  JSON.parse(
    readFileSync(new URL(`../src/locales/${locale}.json`, import.meta.url), "utf8"),
  ) as Tree;

function flatten(tree: Tree, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.set(path, value);
    else for (const [k, v] of flatten(value, path)) out.set(k, v);
  }
  return out;
}

/** Placeholder names and tag names in a message, sorted, for comparison. */
const tokens = (message: string) =>
  [...message.matchAll(/\{(\w+)|<\/?(\w+)>/g)]
    .map(([, arg, tag]) => (arg ? `{${arg}}` : `<${tag}>`))
    .sort()
    .join(" ");

const source = flatten(load("en"));
const errors: string[] = [];

for (const locale of ["ar"]) {
  const target = flatten(load(locale));
  for (const [key, message] of source) {
    const translated = target.get(key);
    if (translated === undefined) errors.push(`${locale}: missing "${key}"`);
    else if (!translated.trim()) errors.push(`${locale}: empty "${key}"`);
    else if (tokens(translated) !== tokens(message))
      errors.push(
        `${locale}: "${key}" has ${tokens(translated) || "nothing"}, English has ${tokens(message) || "nothing"}`,
      );
  }
  for (const key of target.keys()) {
    if (!source.has(key)) errors.push(`${locale}: "${key}" is not in en.json`);
  }
}

if (errors.length) {
  console.error(`Locale files are out of step:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`Locales match: ${source.size} messages.`);
