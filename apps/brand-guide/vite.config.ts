import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path("./src"),
      // Logos, artwork, fonts and agent data come straight from the kit, never from copies.
      "@kit": path("../../docs/brand-kit/v2.2"),
      // Posters, captions and one-pagers that the landing publishes.
      "@landing": path("../landing/public/media"),
    },
  },
  // Relative URLs, so the built guide also works from a subfolder.
  base: "./",
});
