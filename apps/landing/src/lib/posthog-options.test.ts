import type { CaptureResult } from "posthog-js/dist/module.slim";
import { describe, expect, it } from "vitest";
import { posthogOptions, stripAddresses } from "./posthog-options.ts";

const event = (rest: Partial<CaptureResult>) =>
  ({ uuid: "1", event: "$pageview", properties: {}, ...rest }) as CaptureResult;

describe("stripAddresses", () => {
  it("drops query strings and fragments but keeps campaign properties", () => {
    const sent = stripAddresses(
      event({
        properties: {
          $current_url: "https://site.test/pricing?email=a@b.test#x",
          utm_source: "newsletter",
          count: 1,
          $web_vitals_LCP_event: { $current_url: "https://site.test/?a=1", entries: ["x?y"] },
        },
        $set: { $current_url: "https://site.test/?a=1" },
        $set_once: { $initial_current_url: "https://site.test/#a" },
      }),
    );
    expect(sent).toMatchObject({
      properties: {
        $current_url: "https://site.test/pricing",
        utm_source: "newsletter",
        count: 1,
        $web_vitals_LCP_event: { $current_url: "https://site.test/", entries: ["x?y"] },
      },
      $set: { $current_url: "https://site.test/" },
      $set_once: { $initial_current_url: "https://site.test/" },
    });
  });

  it("strips the addresses inside a recording", () => {
    const sent = stripAddresses(
      event({
        event: "$snapshot",
        properties: {
          $snapshot_data: [
            { type: 4, data: { href: "https://site.test/?email=a" } },
            { type: 5, data: { payload: { href: "https://site.test/?email=a" } } },
            { type: 3 },
          ],
        },
      }),
    );
    expect(JSON.stringify(sent)).not.toContain("email");
  });

  it("leaves a dropped event dropped", () => expect(stripAddresses(null)).toBeNull());
});

describe("posthogOptions", () => {
  it("records sessions in production only, with typing masked", () => {
    expect(posthogOptions("staging").disable_session_recording).toBe(true);
    const options = posthogOptions("production");
    expect(options.disable_session_recording).toBe(false);
    expect(options.session_recording.maskAllInputs).toBe(true);
    const { maskAttributeFn } = options.session_recording;
    expect(maskAttributeFn("href", "https://site.test/?email=a#build")).toBe("https://site.test/");
    expect(maskAttributeFn("class", "a?b")).toBe("a?b");
    const masked = options.session_recording.maskCapturedNetworkRequestFn({
      name: "https://site.test/api?token=1",
    } as never);
    expect(masked.name).toBe("https://site.test/api");
  });
});
