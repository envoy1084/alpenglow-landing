import { createRouter } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen.ts"
import { Missing } from "./sections/Missing.tsx"

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultNotFoundComponent: Missing
  })
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
