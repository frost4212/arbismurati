import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";
import { securityHeaders, sitePlugin } from "./build/site.ts";

export default defineConfig(({ mode }) => ({
  appType: "mpa",
  plugins: [react(), sitePlugin(loadEnv(mode, ".", "SITE_").SITE_URL)],
  preview: { headers: securityHeaders },
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    css: true,
    exclude: ["e2e/**", "node_modules/**", "dist/**"],
  },
}));
