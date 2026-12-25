import { useEffect } from "react"
import { startAnalytics } from "./Analytics.ts"
import { analyticsSetup } from "./AnalyticsSetup.ts"

const asksForPrivacy = (): boolean =>
  navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true)

/** Starts analytics once the browser has nothing better to do, so it never competes with the first picture. */
export const useAnalytics = (): void => {
  useEffect(() => {
    const setup = analyticsSetup({
      isDevelopment: import.meta.env.DEV,
      key: import.meta.env["VITE_POSTHOG_KEY"],
      host: import.meta.env["VITE_POSTHOG_HOST"],
      asksForPrivacy: asksForPrivacy()
    })
    if (setup === undefined) return
    const start = () => void startAnalytics(setup)
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 4000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(start, 2000)
    return () => clearTimeout(id)
  }, [])
}
