import { assert, describe, it } from "@effect/vitest"
import { strokesBetween } from "../src/media/SeatStrokes.ts"

describe("strokesBetween", () => {
  it("counts every stroke of the film once, also when the film starts over", () => {
    const whole = strokesBetween(-1, 60)
    assert.isAbove(whole, 0)
    assert.strictEqual(strokesBetween(3, 2.999), whole)
    assert.strictEqual(strokesBetween(3, 3), 0)
  })
})
