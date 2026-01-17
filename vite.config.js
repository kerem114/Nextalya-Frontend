import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  loader: { ".js": ".jsx" },
  plugins: [
    react({
      babel: {
        presets: ["@babel/preset-react"],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@/assets": path.resolve(__dirname, "./src/assets"),
      "@/dummy": path.resolve(__dirname, "./src/dummy"),
      "@/components": path.resolve(__dirname, "./src/components"),
      "@/context": path.resolve(__dirname, "./src/context"),
      "@/helpers": path.resolve(__dirname, "./src/helpers"),
      "@/hooks": path.resolve(__dirname, "./src/hooks"),
      "@/services": path.resolve(__dirname, "./src/services"),
      "@/theme": path.resolve(__dirname, "./src/theme"),
    },
  },
});
