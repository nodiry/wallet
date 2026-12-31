import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { brand } from "./brand.ts";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss(), brand("Wallet")],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    port: 9551,
    strictPort: true,
  },
  preview: {
    port: 9551,
    strictPort: true,
  },
});
