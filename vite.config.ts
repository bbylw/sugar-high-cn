import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2022",
    cssMinify: "lightningcss",
  },
  lint: {
    ignorePatterns: ["node_modules/**", "dist/**"],
  },
  fmt: {
    ignorePatterns: ["README.md", "node_modules/**", "dist/**"],
  },
});
