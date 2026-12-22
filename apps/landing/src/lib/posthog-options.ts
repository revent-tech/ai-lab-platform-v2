import type { CaptureResult, PostHogConfig } from "posthog-js";

/** Drops the query string and fragment of every address in a value, however deep it sits. */
const strip = <T>(value: T): T =>
  value &&
  JSON.parse(JSON.stringify(value).replace(/(https?:\/\/[^\s"?#\\]*)[?#][^\s"\\]*/g, "$1"));

/**
 * Removes what addresses can carry about a person before an event is sent, as the security page
 * promises. Campaign tags still arrive, as properties of their own (`utm_source` and others).
 */
export const stripAddresses = (event: CaptureResult | null): CaptureResult | null =>
  event && {
    ...event,
    properties: strip(event.properties),
    $set: strip(event.$set),
    $set_once: strip(event.$set_once),
  };

/** PostHog's own defaults, apart from what is set here. */
export const posthogOptions = (environment: string) =>
  ({
    // The EU cloud, which the security page names.
    api_host: "https://eu.i.posthog.com",
    defaults: "2026-08-30",
    // Heatmaps and page speed are off in the project's settings, so they are turned on here.
    // Which pages have a heatmap is chosen in PostHog.
    capture_heatmaps: true,
    capture_performance: { web_vitals: true, network_timing: true },
    // Sentry handles errors.
    capture_exceptions: false,
    // Not used here. Flag requests skip `before_send`, and surveys would be the older app's.
    advanced_disable_feature_flags: true,
    disable_surveys: true,
    before_send: stripAddresses,
    disable_session_recording: environment !== "production",
    session_recording: {
      maskAllInputs: true,
      // Page content is compressed before `before_send` sees it, so its links are stripped here.
      maskAttributeFn: (name, value) => (name === "href" ? strip(value) : value),
    },
  }) satisfies Partial<PostHogConfig>;
