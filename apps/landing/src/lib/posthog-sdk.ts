import posthog from "posthog-js/dist/module.slim";
import { AnalyticsExtensions, SessionReplayExtensions } from "posthog-js/dist/extension-bundles";
import "posthog-js/dist/web-vitals";
import { posthogOptions } from "./posthog-options.ts";
import { setReplayLink } from "./replay-link.ts";

/** Sets PostHog up and returns the function that sends an event. */
export async function startPosthog() {
  const environment = import.meta.env.PUBLIC_SENTRY_ENVIRONMENT || "production";
  const records = environment === "production";
  // PostHog looks for the recorder once, as it starts. Without it, everything else still works.
  if (records) await import("posthog-js/dist/posthog-recorder").catch(() => {});
  posthog.init(import.meta.env.PUBLIC_POSTHOG_KEY, {
    ...posthogOptions(environment),
    extensionClasses: { ...AnalyticsExtensions, ...SessionReplayExtensions },
    // The project also holds the older app's events, so each of ours says where it is from. Set
    // here, before the first page view goes out.
    loaded: (ph) =>
      ph.register({ app: "landing-v2", environment, language: document.documentElement.lang }),
  });
  if (records) posthog.onSessionId(() => setReplayLink(posthog.get_session_replay_url()));
  return (name: string, properties: object) => {
    posthog.capture(name, properties);
  };
}
