/**
 * Starts PostHog in the browser. astro.config.mjs adds this file to every page of a build that has
 * PUBLIC_POSTHOG_KEY, and never to the dev server. The SDK itself loads once the page is idle;
 * events from before that wait for it.
 */
import { APP_URL } from "./lib/env.ts";
import { onTrack } from "./lib/events.ts";
import { trackPage } from "./lib/track-page.ts";

type Send = (name: string, properties: object) => void;
let send: Send | undefined;
const waiting: Parameters<Send>[] = [];

onTrack((name, properties) => {
  if (send) send(name, properties);
  else waiting.push([name, properties]);
});
trackPage(APP_URL);

async function start() {
  const { startPosthog } = await import("./lib/posthog-sdk.ts");
  send = await startPosthog();
  for (const event of waiting.splice(0)) send(...event);
}

// Safari has no requestIdleCallback.
if ("requestIdleCallback" in window) requestIdleCallback(() => void start(), { timeout: 3000 });
else setTimeout(() => void start(), 1500);
