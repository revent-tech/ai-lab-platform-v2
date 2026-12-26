import { expect, test } from "vitest";
import { decodeHash } from "@/lib/hash.ts";

test.each([
  ["", ""],
  ["#studio/launch", "studio/launch"],
  ["#a%20b", "a b"],
  ["#100%", "100%"],
  ["#%E0%A4%A", "%E0%A4%A"],
])("reads %j as %j", (hash, text) => {
  expect(decodeHash(hash)).toBe(text);
});
