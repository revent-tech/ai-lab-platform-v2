/**
 * Starts PostHog in the browser. astro.config.mjs adds this file to every page of a build that has
 * PUBLIC_POSTHOG_KEY, and never to the dev server.
 */
import posthog from "posthog-js";
import { onFormResult } from "./lib/form-result.ts";
import { posthogOptions } from "./lib/posthog-options.ts";

const environment = import.meta.env.PUBLIC_SENTRY_ENVIRONMENT || "production";

posthog.init(import.meta.env.PUBLIC_POSTHOG_KEY, {
  ...posthogOptions(environment),
  // The project also holds the older app's events, so each of ours says where it is from.
  loaded: (ph) => ph.register({ app: "landing-v2", environment }),
});

// PostHog captures clicks by itself, but only we know whether a form went through.
onFormResult(({ endpoint, ...result }) =>
  posthog.capture(result.error ? "form_failed" : "form_submitted", { form: endpoint, ...result }),
);

// Nor does it see videos. Each one counts once, however often it is paused or changes theme.
// Media events do not bubble, hence the capture phase.
const played = new WeakSet<EventTarget>();
document.addEventListener(
  "play",
  ({ target }) => {
    if (!(target instanceof HTMLVideoElement) || played.has(target)) return;
    played.add(target);
    posthog.capture("video_played", { video: new URL(target.src).pathname });
  },
  { capture: true },
);
