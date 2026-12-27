import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { defineConfig } from "vite";

const base = process.env.CAPIM_BASE || "/";
if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(base)) throw Error("Use a path like /capim-blog/ for CAPIM_BASE");

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client/src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
    },
  },
  envDir: import.meta.dirname,
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: { port: 3000, fs: { strict: true } },
});
