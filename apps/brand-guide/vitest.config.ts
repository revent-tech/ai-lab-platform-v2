import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      include: ["src/**/*.test.ts"],
      coverage: {
        provider: "v8",
        // Listed explicitly so that logic no test loads still shows up, at 0%.
        include: ["src/lib/**/*.ts", "src/prompts/template.ts"],
        exclude: ["**/*.test.ts"],
        reporter: ["text", "html"],
        thresholds: { statements: 95, branches: 90, functions: 95, lines: 95 },
      },
    },
  }),
);
