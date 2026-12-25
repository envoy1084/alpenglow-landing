// Product analytics (PostHog), loaded after the page has settled and only when `analyticsSetup` says so. Until then, and
// always when it is off, `track` costs nothing. Events sent while PostHog loads wait for it.
import type { PostHog } from "posthog-js"
import { type AnalyticsSetup, postHogConfig } from "./AnalyticsSetup.ts"
import type { SiteEvent } from "./SiteEvent.ts"

type State =
  | { readonly _tag: "Off" }
  | { readonly _tag: "Loading"; readonly waiting: Array<SiteEvent> }
  | { readonly _tag: "On"; readonly posthog: PostHog }

let state: State = { _tag: "Off" }

const send = (posthog: PostHog, event: SiteEvent): void => {
  const { _tag: name, ...properties } = event
  // Leaving the page for a download must not lose the event.
  posthog.capture(name, properties, { transport: "sendBeacon" })
}

/** Sends one event of the catalogue. */
export const track = (event: SiteEvent): void => {
  if (state._tag === "On") send(state.posthog, event)
  else if (state._tag === "Loading") state.waiting.push(event)
}

/** Loads PostHog and sends what has waited for it. */
export const startAnalytics = async (setup: AnalyticsSetup): Promise<void> => {
  if (state._tag !== "Off") return
  const waiting: Array<SiteEvent> = []
  state = { _tag: "Loading", waiting }
  const { default: posthog } = await import("posthog-js")
  posthog.init(setup.key, postHogConfig(setup))
  state = { _tag: "On", posthog }
  for (const event of waiting) send(posthog, event)
}
