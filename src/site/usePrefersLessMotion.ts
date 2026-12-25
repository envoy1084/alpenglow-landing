import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

const subscribe = (notify: () => void) => {
  const query = window.matchMedia(QUERY)
  query.addEventListener("change", notify)
  return () => query.removeEventListener("change", notify)
}

/**
 * Whether the visitor asks for less movement. The hook of `motion` answers before the page has woken up, which does not
 * match the page the build made.
 */
export const usePrefersLessMotion = (): boolean =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false)
