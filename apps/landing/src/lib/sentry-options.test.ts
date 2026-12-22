import { describe, expect, it } from "vitest";
import { sentryOptions } from "./sentry-options.ts";

const dsn = "https://key@o1.ingest.example.com/1";

describe("sentryOptions", () => {
  it("samples every trace locally and one in ten once deployed", () => {
    expect(sentryOptions({ dsn, dev: true })).toMatchObject({
      environment: "development",
      tracesSampleRate: 1,
    });
    expect(sentryOptions({ dsn, dev: false })).toMatchObject({
      environment: "production",
      tracesSampleRate: 0.1,
    });
  });

  it("takes the environment and release it is given, and ignores empty ones", () => {
    expect(
      sentryOptions({ dsn, environment: "staging", release: "abc", dev: false }),
    ).toMatchObject({ environment: "staging", release: "abc" });
    expect(sentryOptions({ dsn, environment: "", release: "", dev: false })).toMatchObject({
      environment: "production",
      release: undefined,
    });
  });

  it("never collects form contents or cookies, or records sessions", () => {
    const options = sentryOptions({ dsn, dev: false });
    expect(options.dataCollection).toMatchObject({ cookies: false, httpBodies: [] });
    expect(options).not.toHaveProperty("replaysSessionSampleRate");
    expect(options).not.toHaveProperty("replaysOnErrorSampleRate");
  });
});
