import { describe, expect, it } from "vitest";
import { mailtoLink } from "./mailto.ts";

describe("mailtoLink", () => {
  it("encodes the subject and the rows", () => {
    const link = new URL(
      mailtoLink("A & B", [
        ["Name", "Sara"],
        ["Plan", "x?y"],
      ]),
    );
    expect(link.protocol).toBe("mailto:");
    expect(link.searchParams.get("subject")).toBe("A & B");
    expect(link.searchParams.get("body")).toBe("Name: Sara\nPlan: x?y");
  });
});
