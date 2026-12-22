import type { BrowserOptions, ExhaustiveDataCollection } from "@sentry/astro";

/**
 * Personal-data capture stays off: the security page promises it. The exhaustive type makes the
 * type check fail when an SDK update adds a category, so a new one is never collected by default.
 */
const dataCollection = {
  userInfo: false,
  cookies: false,
  // The user agent alone, so an error shows its browser and OS. `userInfo` keeps the IP out.
  httpHeaders: { request: { allow: ["User-Agent"] }, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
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
