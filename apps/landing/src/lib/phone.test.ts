import { describe, expect, it } from "vitest";
import { dialCode, nationalNumberFor } from "./phone.ts";

describe("nationalNumberFor", () => {
  it.each([
    ["a plain number", "501234567"],
    ["separators", "50 123-45.(67)"],
    ["a trunk zero", "0501234567"],
    ["a pasted + dial code", "+971 50 123 4567"],
    ["a pasted 00 dial code", "00971501234567"],
  ])("accepts %s", (_, raw) => {
    expect(nationalNumberFor("AE", raw)).toEqual({ ok: true, digits: "501234567" });
  });

  it("refuses another country's dial code", () => {
    expect(nationalNumberFor("AE", "+44 7700 900123")).toEqual({ ok: false, reason: "country" });
  });

  it("refuses a dial code for an unknown country", () => {
    expect(nationalNumberFor("??", "+971501234567")).toEqual({ ok: false, reason: "country" });
  });

  it.each(["123", "123456789012345", "50abc4567", ""])("refuses %j", (raw) => {
    expect(nationalNumberFor("AE", raw)).toEqual({ ok: false, reason: "digits" });
  });
});

describe("dialCode", () => {
  const codes = [["AE", "UAE (+971)"]] as const;

  it("reads the code from the label", () => {
    expect(dialCode(codes, "AE")).toBe("+971");
  });

  it("is empty for an unknown or missing country", () => {
    expect(dialCode(codes, "GB")).toBe("");
    expect(dialCode(codes)).toBe("");
  });
});
