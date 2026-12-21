import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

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
const apiHost = new URL(APP_API_URL);
const imageHosts = [
  { protocol: apiHost.protocol.slice(0, -1), hostname: apiHost.hostname, port: apiHost.port },
  { protocol: "https", hostname: PUBLIC_CDN_HOST },
];

export default defineConfig({
  site: PUBLIC_SITE_URL,
  integrations: [react()],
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
        "media-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Radix's scroll lock adds this one inline <style> when a dialog opens.
      styleDirective: {
        // React's style props become style attributes.
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
        hashes: ["sha256-nzTgYzXYDNe6BAHiiI7NNlfK8n/auuOAhh2t92YvuXo="],
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    server: { fs: { allow: ["../.."] } },
  },
});
