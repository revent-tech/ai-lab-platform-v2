import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://ailab.revent.store",
  integrations: [react()],
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: "never" },
  // Markdown is only the changelog entries, which have no code blocks. Shiki's inline styles
  // would not work with the CSP below, so highlighting stays off.
  markdown: { syntaxHighlight: false },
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
