import { describe, expect, it } from "vitest";
import { apiUrl } from "./api-url.ts";

describe("apiUrl", () => {
  it.each(["https://app.test/api", "https://app.test/api/"])(
    "keeps the base path of %s",
    (base) => {
      expect(apiUrl(base, "/public/pricing").href).toBe("https://app.test/api/public/pricing");
    },
  );

  it("adds query parameters", () => {
    expect(apiUrl("https://app.test", "public/changelog", { locale: "ar" }).search).toBe(
      "?locale=ar",
    );
  });
});
