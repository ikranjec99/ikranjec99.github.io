import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  build: {
    assets: "astro",
  },
  output: "static",
  outDir: "./dist",
  // Github pages config
  site: "https://ikranjec99.github.io",
});
