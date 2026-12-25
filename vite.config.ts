import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { site } from "./src/site/Site.ts"

export default defineConfig({
  plugins: [
    tailwindcss(),
    // Every page is written to a file when the site is built, so crawlers and slow phones get finished HTML and the
    // site needs no server.
    tanstackStart({
      pages: [
        ...["/", "/press", "/credits", "/privacy"].map((path) => ({ path })),
        // Cloudflare shows this file for every address that leads nowhere.
        { path: "/404", prerender: { outputPath: "/404.html" }, sitemap: { exclude: true } }
      ],
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      sitemap: { enabled: true, host: site.url }
    }),
    viteReact()
  ]
})
