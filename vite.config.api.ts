import { defineConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "api/[...route].ts"),
      formats: ["es"],
    },
    outDir: "api-build",
    target: "node22",
    ssr: true,
    rollupOptions: {
      external: [
        "fs", "path", "url", "http", "https", "os", "crypto",
        "stream", "util", "events", "buffer", "querystring",
        "child_process", "express", "cors", "serverless-http",
      ],
      output: {
        format: "es",
        entryFileNames: "[...route].js",
      },
    },
    minify: false,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
});
