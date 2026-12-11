import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  // Le projet utilise du CSS simple, sans configuration PostCSS externe.
  css: { postcss: { plugins: [] } },
});
