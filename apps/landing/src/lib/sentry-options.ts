import type { BrowserOptions, ExhaustiveDataCollection } from "@sentry/astro";

/**
 * What the SDK collects by itself. The visitor's IP address, headers and URL parameters are on, for
 * debugging; Sentry filters values whose names look secret, such as `token`. Form contents and
 * cookies stay out. The exhaustive type makes the type check fail when an SDK update adds a
 * category, so a new one is never collected by default.
 *
 * TODO: the security page still says personal-data capture is off. Update it (`security` in both
 * locale files) before this reaches production.
 */
const dataCollection = {
  userInfo: true,
  cookies: false,
  httpHeaders: { request: true, response: true },
  httpBodies: [],
  urlQueryParams: true,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: true,
  frameContextLines: 5,
} satisfies ExhaustiveDataCollection;

type SentryEnv = { dsn?: string; environment?: string; release?: string; dev: boolean };

/**
 * Options for the browser SDK: errors, tracing and logs. Session Replay is left out on purpose,
 * since the security page says Sentry records no sessions.
 */
export function sentryOptions({ dsn, environment, release, dev }: SentryEnv) {
  return {
    dsn,
    environment: environment || (dev ? "development" : "production"),
    release: release || undefined,
    // Every page load locally, one in ten once deployed.
    tracesSampleRate: dev ? 1 : 0.1,
    dataCollection,
  } satisfies BrowserOptions;
}
