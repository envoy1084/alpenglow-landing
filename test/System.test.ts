import { assert, describe, it } from "@effect/vitest"
import { systemOf } from "../src/site/System.ts"

const SAFARI =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Safari/605.1.15"

describe("systemOf", () => {
  it("tells a Mac from an iPad that calls itself a Mac", () => {
    assert.strictEqual(systemOf(SAFARI, 0), "mac")
    assert.strictEqual(systemOf(SAFARI, 5), "phone")
  })

  it("knows an iPhone although its name says Mac OS X", () => {
    assert.strictEqual(systemOf("Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)", 5), "phone")
  })
})
