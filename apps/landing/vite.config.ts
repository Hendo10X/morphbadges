import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Alias the package to its source so the landing runs without a build step.
// The import path stays `morphbadges`, exactly as a consumer would write it.
const pkgSrc = fileURLToPath(
  new URL("../../packages/morphbadges/src/index.ts", import.meta.url)
);
const pkgCss = fileURLToPath(
  new URL("../../packages/morphbadges/src/morphbadges.css", import.meta.url)
);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "morphbadges/styles.css": pkgCss,
      morphbadges: pkgSrc,
    },
  },
});
