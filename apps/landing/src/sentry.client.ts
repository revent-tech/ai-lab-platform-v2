/**
 * Starts Sentry in the browser. The Sentry integration adds this file to every page, and only when
 * PUBLIC_SENTRY_DSN is set (see astro.config.mjs).
 */
import * as Sentry from "@sentry/astro";
import { onFormResult } from "./lib/form-result.ts";
import { sentryOptions } from "./lib/sentry-options.ts";

Sentry.init(
  sentryOptions({
    dsn: import.meta.env.PUBLIC_SENTRY_DSN,
    environment: import.meta.env.PUBLIC_SENTRY_ENVIRONMENT,
    release: import.meta.env.PUBLIC_SENTRY_RELEASE,
    dev: import.meta.env.DEV,
  }),
);

onFormResult((result) => {
  if (result.error) Sentry.logger.warn("Form submission failed", result);
});
