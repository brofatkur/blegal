import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";
import { renderRoute } from "./scripts/articles.mjs";

function artikelDevPlugin(): Plugin {
  return {
    name: "blegal-artikel",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || "";
        if (url.startsWith("/artikel/artikel.css")) {
          res.setHeader("Content-Type", "text/css; charset=utf-8");
          res.end(fs.readFileSync(path.resolve("scripts/artikel.css"), "utf8"));
          return;
        }
        const html = renderRoute(url);
        if (!html) {
          next();
          return;
        }
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), artikelDevPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
