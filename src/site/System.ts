import type { System } from "../analytics/SiteEvent.ts"

/** What the visitor's device runs. An iPad calls itself a Mac, but has a touch screen. */
export const systemOf = (agent: string, touchPoints: number): System => {
  if (/iPhone|iPad|Android/i.test(agent)) return "phone"
  if (/Macintosh|Mac OS X/i.test(agent)) return touchPoints > 1 ? "phone" : "mac"
  if (/Windows/i.test(agent)) return "windows"
  if (/Linux|CrOS/i.test(agent)) return "linux"
  return "other"
}

export const thisSystem = (): System => systemOf(navigator.userAgent, navigator.maxTouchPoints)
