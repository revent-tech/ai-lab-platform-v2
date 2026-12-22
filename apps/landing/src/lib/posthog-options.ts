import type { CaptureResult, PostHogConfig } from "posthog-js/dist/module.slim";

/** An address without its query string and fragment, which can carry personal details. */
const bare = (value: unknown) =>
  typeof value === "string" && /^https?:\/\//.test(value) ? value.replace(/[?#].*$/, "") : value;

/** The same for every address in an object, however deep: page speed events nest theirs. */
function bareAll<T>(value: T): T {
  if (Array.isArray(value)) return value.map(bareAll) as T;
  if (value && Object.getPrototypeOf(value) === Object.prototype)
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, bareAll(v)])) as T;
  return bare(value) as T;
}

type RecordedEvent = { data?: { href?: unknown; payload?: { href?: unknown } } };

/**
 * Strips every address in an event before it is sent, as the security page promises. Campaign tags
 * still arrive, since PostHog reads them into properties of their own (`utm_source` and others).
 */
export function stripAddresses(event: CaptureResult | null): CaptureResult | null {
  if (!event) return event;
  // A recording notes the address of each page in its own events.
  const recorded = event.properties.$snapshot_data as RecordedEvent[] | undefined;
  if (Array.isArray(recorded)) {
    for (const { data } of recorded) {
      if (data?.href) data.href = bare(data.href);
      if (data?.payload?.href) data.payload.href = bare(data.payload.href);
    }
    // The rest is page content, too large to walk. `maskAttributeFn` below covers its links.
    const { $snapshot_data, ...rest } = event.properties;
    return { ...event, properties: { ...bareAll(rest), $snapshot_data } };
  }
  return {
    ...event,
    properties: bareAll(event.properties),
    ...(event.$set && { $set: bareAll(event.$set) }),
    ...(event.$set_once && { $set_once: bareAll(event.$set_once) }),
  };
}

/** Options for PostHog: page views, our own events and, in production only, session recordings. */
export function posthogOptions(environment: string) {
  return {
    // The EU cloud, which the security page names.
    api_host: "https://eu.i.posthog.com",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-08-30",
    // Everything it needs is bundled, so the page's policy allows no outside scripts.
    disable_external_dependency_loading: true,
    // Events are named in events.ts instead of being guessed from clicks.
    autocapture: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    // `posthog-sdk.ts` bundles the plain page speed module, not the larger one with attribution.
    capture_performance: { web_vitals: true, web_vitals_attribution: false, network_timing: true },
    // Sentry handles errors.
    capture_exceptions: false,
    advanced_disable_feature_flags: true,
    before_send: stripAddresses,
    disable_session_recording: environment !== "production",
    enable_recording_console_log: false,
    // What is typed is masked. Elements that repeat it carry the `ph-no-capture` class.
    session_recording: {
      maskAllInputs: true,
      // A link to a section of the page is recorded with the page's whole address.
      maskAttributeFn: (name, value) => (name === "href" ? (bare(value) as string) : value),
      recordHeaders: false,
      recordBody: false,
      maskCapturedNetworkRequestFn: (request) => ({
        ...request,
        name: bare(request.name) as string,
      }),
    },
  } satisfies Partial<PostHogConfig>;
}
