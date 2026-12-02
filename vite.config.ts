import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build` makes the normal site in dist/.
// `npm run build:preview` makes one self-contained HTML file (hash routing) for quick sharing.
export default defineConfig(({ mode }) => ({
  plugins: mode === "preview" ? [react(), viteSingleFile()] : [react()],
  define: { __HASH_ROUTER__: JSON.stringify(mode === "preview") },
  build: {
    outDir: mode === "preview" ? "dist-preview" : "dist",
    chunkSizeWarningLimit: 900,
    assetsInlineLimit: mode === "preview" ? 100_000_000 : 4096,
  },
}));
