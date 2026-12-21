// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

export default defineConfig({
  // Relative asset URLs: the same dist opens from file:// (review screenshots) and from a GitHub Pages sub-path.
  build: { inlineStylesheets: "always", assetsPrefix: "." },
  compressHTML: true,
  devToolbar: { enabled: false },
});
