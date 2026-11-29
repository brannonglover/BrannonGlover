/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3200 },
  preview: { port: 3200 },
  // Netlify publishes the "build" folder, same as the old Create React App setup.
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
});
