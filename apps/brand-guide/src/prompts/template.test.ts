import { describe, expect, test } from "vitest";
import { parseTemplate, readMarkdown } from "@/prompts/template.ts";

describe("parseTemplate", () => {
  test("splits text, brand values and fields in order", () => {
    expect(parseTemplate("Hi {{agent}}, {{ Goal | fill the webinar }}.", ["agent"])).toEqual({
      parts: [
        { kind: "text", text: "Hi " },
        { kind: "brand", name: "agent" },
        { kind: "text", text: ", " },
        { kind: "field", label: "Goal" },
        { kind: "text", text: "." },
      ],
      fields: [{ label: "Goal", options: ["fill the webinar"] }],
    });
  });

  test("reads options separated by semicolons as a choice", () => {
    const { fields } = parseTemplate("{{Tone | calm ; playful;bold}}", []);
    expect(fields).toEqual([{ label: "Tone", options: ["calm", "playful", "bold"] }]);
  });

  test("asks once for a field that is repeated", () => {
    const { parts, fields } = parseTemplate("{{Goal | sell}}{{Goal}}", []);
    expect(fields).toHaveLength(1);
    expect(parts).toEqual([
      { kind: "field", label: "Goal" },
      { kind: "field", label: "Goal" },
    ]);
  });

  test("leaves a prompt without tags as it is", () => {
    expect(parseTemplate("Just text", [])).toEqual({
      parts: [{ kind: "text", text: "Just text" }],
      fields: [],
    });
  });

  test("refuses an unknown tag", () => {
    expect(() => parseTemplate("{{Gaol}}", ["agent"])).toThrow("Unknown tag {{Gaol}}");
  });
});

describe("readMarkdown", () => {
  test("splits the header from the body", () => {
    expect(readMarkdown("---\ntitle: Post\nuse: Launch: day one\n---\n\nBody\n")).toEqual({
      meta: { title: "Post", use: "Launch: day one" },
      body: "Body",
    });
  });

  test("reads Windows line endings", () => {
    expect(readMarkdown("---\r\ntitle: Post\r\n---\r\nBody")).toEqual({
      meta: { title: "Post" },
      body: "Body",
    });
  });

  test("finds nothing in a file without a header", () => {
    const { meta, body } = readMarkdown("Body");
    expect(meta.title).toBeUndefined();
    expect(body).toBe("");
  });
});
