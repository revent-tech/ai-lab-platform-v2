import { expect, test } from "vitest";
import { promptGroups } from "@/prompts/prompts.ts";

// Importing the prompts parses every file, so a missing title or an unknown tag fails here too.
const files = Object.keys(import.meta.glob("./*/*.md")).filter((f) => !f.startsWith("./context/"));
const prompts = promptGroups.flatMap((group) => group.prompts);

test("every prompt file is in a group the guide shows", () => {
  expect(prompts.map((prompt) => prompt.id).sort()).toEqual(files.sort());
});

test.each(prompts)("$id has text, and defines each field once with a default", (prompt) => {
  expect(prompt.parts.length).toBeGreaterThan(0);
  const labels = prompt.fields.map((field) => field.label);
  expect(new Set(labels).size).toBe(labels.length);
  for (const { options } of prompt.fields) expect(options.every(Boolean)).toBe(true);
});
