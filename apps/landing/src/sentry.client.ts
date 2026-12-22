/**
 * Starts Sentry in the browser. The Sentry integration adds this file to every page, and only when
 * PUBLIC_SENTRY_DSN is set (see astro.config.mjs).
 */
import * as Sentry from "@sentry/astro";
import { onTrack } from "./lib/events.ts";
import { onReplayLink } from "./lib/replay-link.ts";
import { sentryOptions } from "./lib/sentry-options.ts";

Sentry.init(
  sentryOptions({
    dsn: import.meta.env.PUBLIC_SENTRY_DSN,
    environment: import.meta.env.PUBLIC_SENTRY_ENVIRONMENT,
    release: import.meta.env.PUBLIC_SENTRY_RELEASE,
    dev: import.meta.env.DEV,
  }),
);

onTrack((name, properties) => {
  if (name === "form_failed") Sentry.logger.warn("Form submission failed", { ...properties });
});
onReplayLink((url) => Sentry.setContext("PostHog", { recording: url }));
