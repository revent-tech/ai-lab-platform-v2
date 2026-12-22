import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * A plain Vite config on purpose: Astro's `getViteConfig()` would load astro.config.mjs, which
 * needs a filled-in .env and fetches pricing from the app.
 */
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    {
      // Modules only the Astro build provides; a test supplies their contents with `vi.doMock`.
      name: "landing-virtual-modules",
      resolveId: (id) => (id === "virtual:pricing" || id === "astro:content" ? id : undefined),
      load: (id) => (id === "virtual:pricing" || id === "astro:content" ? "" : undefined),
    },
  ],
  test: {
    include: ["src/**/*.test.ts", "*.test.ts"],
    env: {
      PUBLIC_APP_URL: "https://app.test",
      PUBLIC_SITE_URL: "https://site.test",
    },
    unstubGlobals: true,
    unstubEnvs: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      // Listed explicitly so that logic no test loads still shows up, at 0%.
      include: [
        "src/lib/**/*.ts",
        "src/services/**/*.ts",
        "src/**/*-{payload,summary,data}.ts",
        "src/pricing.ts",
        "src/content.config.ts",
        "pricing-plugin.mjs",
      ],
      // Static tables, and code that only drives the DOM or React.
      exclude: [
        "**/*.test.ts",
        "src/data.ts",
        "src/partners-data.ts",
        "src/custom-agents-data.ts",
        "src/lib/{guide-art,layout,posthog-sdk,scroll,theme,tour-video,track-page,use-submission}.ts",
      ],
      reporter: ["text", "html"],
      // A little below what the tests reach, so coverage cannot slip unnoticed.
      thresholds: { statements: 95, branches: 90, functions: 93, lines: 95 },
    },
  },
});
