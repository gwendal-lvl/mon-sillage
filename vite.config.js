import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  // Plain CSS does not need an external PostCSS configuration.
  css: { postcss: { plugins: [] } },
});
