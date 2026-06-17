import { defineConfig } from "tsup";
import { copyFileSync } from "node:fs";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  outExtension({ format }) {
    return { js: format === "cjs" ? ".cjs" : ".js" };
  },
  dts: true,
  clean: true,
  sourcemap: true,
  external: ["react", "react-dom", "motion", "motion/react"],
  // Ship the stylesheet verbatim so consumers can `import "morphbadges/styles.css"`.
  onSuccess: async () => {
    copyFileSync("src/morphbadges.css", "dist/morphbadges.css");
  },
});
