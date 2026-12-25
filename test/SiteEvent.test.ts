import { assert, describe, it } from "@effect/vitest"
import * as Schema from "effect/Schema"
import { SiteEvent } from "../src/analytics/SiteEvent.ts"

const isEvent = Schema.is(SiteEvent)

describe("SiteEvent", () => {
  it("accepts the events of the catalogue", () => {
    assert.isTrue(
      isEvent({ _tag: "download_pressed", from: "night", system: "mac", version: "1.0.0", is_online: true })
    )
    assert.isTrue(isEvent({ _tag: "paddled", strokes: 10, with: "key" }))
  })

  it("rejects an unknown event, a place that is not on the page and half a stroke", () => {
    assert.isFalse(isEvent({ _tag: "clicked", from: "night" }))
    assert.isFalse(isEvent({ _tag: "film_opened", from: "sidebar" }))
    assert.isFalse(isEvent({ _tag: "paddled", strokes: 1.5, with: "key" }))
  })
})
