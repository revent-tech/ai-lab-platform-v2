import type { CaptureResult } from "posthog-js";
import { describe, expect, it } from "vitest";
import { posthogOptions, stripAddresses } from "./posthog-options.ts";

describe("stripAddresses", () => {
  it("drops query strings and fragments wherever an address is, and keeps the rest", () => {
    const event = {
      uuid: "1",
      event: "$autocapture",
      timestamp: new Date(0),
      properties: {
        $current_url: "https://site.test/pricing?email=a@b.test#x",
        $elements_chain: 'a:attr__href="https://site.test/signup?email=a"text="Why us?"',
        $web_vitals_LCP_event: { $current_url: "https://site.test/?a=1" },
        $heatmap_data: { "https://site.test/?email=a": [{ x: 1 }] },
        utm_source: "newsletter",
      },
      $set_once: { $initial_current_url: "https://site.test/#a" },
    } as CaptureResult;
    expect(stripAddresses(event)).toEqual({
      ...event,
      properties: {
        $current_url: "https://site.test/pricing",
        $elements_chain: 'a:attr__href="https://site.test/signup"text="Why us?"',
        $web_vitals_LCP_event: { $current_url: "https://site.test/" },
        $heatmap_data: { "https://site.test/": [{ x: 1 }] },
        utm_source: "newsletter",
      },
      $set_once: { $initial_current_url: "https://site.test/" },
    });
  });

  it("leaves a dropped event dropped", () => expect(stripAddresses(null)).toBeNull());
});

it("records sessions in production only, with typing masked", () => {
  expect(posthogOptions("staging").disable_session_recording).toBe(true);
  const { disable_session_recording, session_recording } = posthogOptions("production");
  expect(disable_session_recording).toBe(false);
  expect(session_recording.maskAllInputs).toBe(true);
  expect(session_recording.maskAttributeFn("href", "https://a.test/?b=1#c")).toBe(
    "https://a.test/",
  );
  expect(session_recording.maskAttributeFn("class", "a?b")).toBe("a?b");
});
