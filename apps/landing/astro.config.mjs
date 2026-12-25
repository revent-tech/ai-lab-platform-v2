import react from "@astrojs/react";
import sentry from "@sentry/astro/integration";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import { pricingData } from "./pricing-plugin.mjs";
import { MEDIA_ORIGIN } from "./src/lib/media.ts";

// Astro runs under Node, which does not read .env by itself. Values already in the environment
// win, so a deploy's build arguments override the file.
try {
  process.loadEnvFile();
} catch {
  // No .env file: use the environment as it is.
}

// The app API's base URL. The changelog (src/content.config.ts) is read from it, so the site
// cannot be built or run without it.
const { APP_API_URL } = process.env;
if (!APP_API_URL) {
  throw new Error(
    "Set APP_API_URL to the app's API base URL, such as https://ailab.revent.store/api. " +
      "Locally, copy apps/landing/.env.example to apps/landing/.env.",
  );
}

// Hosts that the API's changelog links images on: the API itself and the app's media CDN. The
// build downloads and resizes those images.
const { PUBLIC_SITE_URL, PUBLIC_CDN_HOST } = process.env;
for (const [name, value] of Object.entries({ PUBLIC_SITE_URL, PUBLIC_CDN_HOST })) {
  if (!value)
    throw new Error(`Set ${name}. Locally, copy apps/landing/.env.example to apps/landing/.env.`);
}
// The forms post to the app (public/bespoke-leads, public/partner-applications) and read its
// partner terms from the browser, so the page's connect-src allows the app's origin. Turnstile,
// when its site key is set, loads a script and a frame from Cloudflare.
const { PUBLIC_APP_URL, PUBLIC_TURNSTILE_SITE_KEY } = process.env;
if (!PUBLIC_APP_URL)
  throw new Error(
    "Set PUBLIC_APP_URL. Locally, copy apps/landing/.env.example to apps/landing/.env.",
  );
const appOrigin = new URL(PUBLIC_APP_URL).origin;
const turnstileOrigin = PUBLIC_TURNSTILE_SITE_KEY ? ["https://challenges.cloudflare.com"] : [];

// Sentry is optional: without a DSN, no Sentry code reaches the pages. Source maps are made and
// uploaded only when the build has a token, and are then deleted from dist.
const { PUBLIC_SENTRY_DSN, PUBLIC_SENTRY_RELEASE, SENTRY_AUTH_TOKEN } = process.env;
const sentryOrigin = PUBLIC_SENTRY_DSN ? [new URL(PUBLIC_SENTRY_DSN).origin] : [];
const sentryIntegration = () =>
  sentry({
    org: "revent-jp",
    project: "ai-lab-landing",
    authToken: SENTRY_AUTH_TOKEN,
    // The pages are static, so there is no server to watch.
    enabled: { client: true, server: false },
    clientInitPath: fileURLToPath(new URL("./src/sentry.client.ts", import.meta.url)),
    // src/sentry.client.ts sets the release; injecting it would add an inline script.
    release: { name: PUBLIC_SENTRY_RELEASE || undefined, inject: false },
    sourcemaps: { upload: !!SENTRY_AUTH_TOKEN, injectDebugIds: !!SENTRY_AUTH_TOKEN },
    bundleSizeOptimizations: { excludeDebugStatements: true },
    telemetry: false,
  });

// PostHog is optional too, and off in the dev server even with a key: only a build gets the script.
const { PUBLIC_POSTHOG_KEY } = process.env;
const posthogOrigins = PUBLIC_POSTHOG_KEY
  ? ["https://eu.i.posthog.com", "https://eu-assets.i.posthog.com"]
  : [];
const posthogIntegration = {
  name: "posthog",
  hooks: {
    "astro:config:setup": ({ command, injectScript }) => {
      if (command !== "build") return;
      const script = fileURLToPath(new URL("./src/posthog.client.ts", import.meta.url));
      injectScript("page", `import ${JSON.stringify(script)};`);
    },
  },
};

const apiHost = new URL(APP_API_URL);
// IMAGE_ORIGINS is optional: comma-separated origins to allow as well. Locally, the API can link
// its media on another port than its own, such as http://localhost:3000.
const extraHosts = (process.env.IMAGE_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) => {
    const url = new URL(origin);
    return { protocol: url.protocol.slice(0, -1), hostname: url.hostname, port: url.port };
  });
const imageHosts = [
  { protocol: apiHost.protocol.slice(0, -1), hostname: apiHost.hostname, port: apiHost.port },
  { protocol: "https", hostname: PUBLIC_CDN_HOST },
  ...extraHosts,
];

export default defineConfig({
  site: PUBLIC_SITE_URL,
  integrations: [
    react(),
    ...(PUBLIC_SENTRY_DSN ? [sentryIntegration()] : []),
    ...(PUBLIC_POSTHOG_KEY ? [posthogIntegration] : []),
  ],
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: "never" },
  image: {
    remotePatterns: imageHosts,
  },
  // Astro hashes its own inline scripts and styles into a policy in each page's <meta>.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `media-src 'self' ${MEDIA_ORIGIN}`,
        `connect-src 'self' ${[appOrigin, ...turnstileOrigin, ...sentryOrigin, ...posthogOrigins].join(" ")}`,
        ...(turnstileOrigin.length ? [`frame-src ${turnstileOrigin.join(" ")}`] : []),
        // PostHog compresses recordings in a worker.
        ...(posthogOrigins.length ? ["worker-src 'self' blob:"] : []),
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", ...turnstileOrigin, ...posthogOrigins] },
      // Radix's scroll lock adds this one inline <style> when a dialog opens.
      styleDirective: {
        // React's style props become style attributes.
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
        hashes: ["sha256-nzTgYzXYDNe6BAHiiI7NNlfK8n/auuOAhh2t92YvuXo="],
      },
    },
  },
  vite: {
    plugins: [tailwindcss(), pricingData(APP_API_URL)],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    server: { fs: { allow: ["../.."] } },
  },
});
