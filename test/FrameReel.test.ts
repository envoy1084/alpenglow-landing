import { assert, describe, it } from "@effect/vitest"
import { loadingOrder, nearestLoaded } from "../src/media/FrameReel.ts"

describe("loadingOrder", () => {
  it("loads every frame once, and the whole evening roughly before the details", () => {
    const order = loadingOrder(20)
    assert.deepStrictEqual(order.slice(0, 3), [0, 8, 16])
    assert.deepStrictEqual([...order].sort((a, b) => a - b), Array.from({ length: 20 }, (_, index) => index))
  })
})

describe("nearestLoaded", () => {
  it("shows the closest frame there is, or none", () => {
    const loaded = new Set([0, 8])
    assert.strictEqual(nearestLoaded((index) => loaded.has(index), 6, 20), 8)
    assert.strictEqual(nearestLoaded((index) => loaded.has(index), 3, 20), 0)
    assert.isUndefined(nearestLoaded(() => false, 3, 20))
  })
})
