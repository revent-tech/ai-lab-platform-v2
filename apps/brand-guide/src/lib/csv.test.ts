import planner from "@kit/Marketing/Post planner.csv?raw";
import storyboard from "@kit/Reels/Storyboard.csv?raw";
import { describe, expect, test } from "vitest";
import { parseCsv } from "@/lib/csv.ts";

describe("parseCsv", () => {
  test("keys each row by the header", () => {
    expect(parseCsv("a,b\n1,2\n3,4\n")).toEqual([
      { a: "1", b: "2" },
      { a: "3", b: "4" },
    ]);
  });

  test("keeps commas, line breaks and escaped quotes inside quoted cells", () => {
    expect(parseCsv('a,b\n"one, two","say ""hi""\nthere"')).toEqual([
      { a: "one, two", b: 'say "hi"\nthere' },
    ]);
  });

  test("ignores a leading BOM and reads Windows line endings", () => {
    expect(parseCsv("\uFEFFa,b\r\n1,2\r\n")).toEqual([{ a: "1", b: "2" }]);
  });

  test("gives empty and missing cells an empty string", () => {
    expect(parseCsv('a,b,c\n,"",\n1')).toEqual([
      { a: "", b: "", c: "" },
      { a: "1", b: "", c: "" },
    ]);
  });

  test("has no records without rows below the header", () => {
    expect(parseCsv("a,b")).toEqual([]);
  });
});

test.each([
  ["post planner", planner, ["File", "Caption", "Alt text", "Destination", "Status"]],
  ["storyboard", storyboard, ["Seconds", "Beat", "Reference action"]],
])("the kit's %s has a value in every column the guide shows", (_, source, columns) => {
  const rows = parseCsv(source);
  expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) for (const column of columns) expect(row[column]).toBeTruthy();
});
