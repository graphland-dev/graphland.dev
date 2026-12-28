import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

/** These answer each visitor on their own (a query, a cookie, an ID), so they are never written to a file. */
const LIVE = /^\/(api|contact|deck|emp|legal-papers|order|pay)(\/|$)|[?#]|\.\w+$/;

export default defineConfig({
  server: { port: 3000 },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        // about.html, not about/index.html: Cloudflare then serves it at /about without a redirect.
        autoSubfolderIndex: false,
        autoStaticPathsDiscovery: false,
        crawlLinks: true,
        failOnError: true,
        filter: ({ path }) => !LIVE.test(path),
      },
      // The crawler starts here and follows the links. Nothing links to the design system.
      pages: [{ path: "/" }, { path: "/design-system" }],
    }),
    react(),
  ],
});
