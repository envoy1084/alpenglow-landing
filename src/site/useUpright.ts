import { useSyncExternalStore } from "react"
import { UPRIGHT } from "../media/Clips.ts"

const subscribe = (notify: () => void) => {
  const query = window.matchMedia(UPRIGHT)
  query.addEventListener("change", notify)
  return () => query.removeEventListener("change", notify)
}

/** Whether the page is upright, like a phone in the hand. */
export const useUpright = (): boolean =>
  useSyncExternalStore(subscribe, () => window.matchMedia(UPRIGHT).matches, () => false)
