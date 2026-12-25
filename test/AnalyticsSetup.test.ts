import { assert, describe, it } from "@effect/vitest"
import { analyticsSetup, postHogConfig } from "../src/analytics/AnalyticsSetup.ts"

const on = { isDevelopment: false, key: "phc_key", host: "https://eu.i.posthog.com/", asksForPrivacy: false }

describe("analyticsSetup", () => {
  it("is on with a key and an address", () => {
    assert.deepStrictEqual(analyticsSetup(on), { key: "phc_key", host: "https://eu.i.posthog.com" })
  })

  it("is off in development, without a key or address, and when the browser asks for privacy", () => {
    assert.isUndefined(analyticsSetup({ ...on, isDevelopment: true }))
    assert.isUndefined(analyticsSetup({ ...on, key: " " }))
    assert.isUndefined(analyticsSetup({ ...on, host: undefined }))
    assert.isUndefined(analyticsSetup({ ...on, asksForPrivacy: true }))
  })
})

describe("postHogConfig", () => {
  it("keeps the promises of the privacy page", () => {
    const config = postHogConfig({ key: "phc_key", host: "https://eu.i.posthog.com" })
    assert.strictEqual(config.cookieless_mode, "always")
    assert.isFalse(config.autocapture)
    assert.isTrue(config.disable_session_recording)
  })
})
