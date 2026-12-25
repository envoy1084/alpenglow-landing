import { createRootRoute, HeadContent, Outlet, Scripts, useMatch } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { useAnalytics } from "../analytics/useAnalytics.ts"
import styles from "../styles.css?url"

const verification = import.meta.env["VITE_GOOGLE_SITE_VERIFICATION"]

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#0a1220" },
      ...(typeof verification === "string" && verification !== ""
        ? [{ name: "google-site-verification", content: verification }]
        : [])
    ],
    links: [
      { rel: "preload", href: "/fonts/ysabeau.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: styles },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" }
    ],
    // Before the first paint, so that what arrives on scroll is never seen twice. Without JavaScript all of it shows.
    scripts: [{ children: "document.documentElement.classList.add('js')" }]
  }),
  component: Root,
  shellComponent: Shell
})

function Root() {
  useAnalytics()
  return <Outlet />
}

function Shell({ children }: { readonly children: ReactNode }) {
  // The page for unknown addresses is shown at every one of them, so it cannot wake up as the route it was made for.
  const isMissing = useMatch({ from: "/404", shouldThrow: false }) !== undefined
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {!isMissing && <Scripts />}
      </body>
    </html>
  )
}
