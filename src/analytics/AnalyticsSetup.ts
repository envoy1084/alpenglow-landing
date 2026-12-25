import type { PostHogConfig } from "posthog-js"

/** Where this build sends its events. */
export interface AnalyticsSetup {
  readonly key: string
  readonly host: string
}

interface AnalyticsSwitches {
  readonly isDevelopment: boolean
  /** `VITE_POSTHOG_KEY` */
  readonly key: string | undefined
  /** `VITE_POSTHOG_HOST` */
  readonly host: string | undefined
  /** The visitor's browser asks not to be followed. */
  readonly asksForPrivacy: boolean
}

/** Whether this page reports anything. `undefined` turns analytics off and PostHog never loads. */
export const analyticsSetup = (switches: AnalyticsSwitches): AnalyticsSetup | undefined => {
  if (switches.isDevelopment || switches.asksForPrivacy) return undefined
  const [key, host] = [switches.key?.trim(), switches.host?.trim()]
  if (key === undefined || key === "" || host === undefined || host === "") return undefined
  return { key, host: host.replace(/\/+$/, "") }
}

/**
 * PostHog without cookies or storage, so the site needs no banner. The project must have cookieless mode switched on,
 * or PostHog drops the events. Only the events of the catalogue are sent, with page views, leaves, errors and vitals.
 */
export const postHogConfig = (setup: AnalyticsSetup): Partial<PostHogConfig> => ({
  api_host: setup.host,
  ui_host: setup.host.includes("eu.") ? "https://eu.posthog.com" : "https://us.posthog.com",
  cookieless_mode: "always",
  person_profiles: "identified_only",
  autocapture: false,
  capture_pageview: "history_change",
  capture_pageleave: true,
  capture_exceptions: true,
  capture_performance: { web_vitals: true, network_timing: false },
  disable_session_recording: true,
  disable_surveys: true
})
