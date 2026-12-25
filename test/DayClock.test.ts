import { assert, describe, it } from "@effect/vitest"
import { clockText, hourAt } from "../src/site/DayClock.ts"

const marks = [{ top: 0, hour: 5.5 }, { top: 1000, hour: 7.5 }, { top: 3000, hour: 23.3 }]

describe("DayClock", () => {
  it("moves evenly between two parts of the page", () => {
    assert.strictEqual(hourAt(marks, 0), 5.5)
    assert.strictEqual(hourAt(marks, 500), 6.5)
    assert.strictEqual(hourAt(marks, 1000), 7.5)
  })

  it("stays at the first and last hour beyond the ends of the page", () => {
    assert.strictEqual(hourAt(marks, -80), 5.5)
    assert.strictEqual(hourAt(marks, 9000), 23.3)
  })

  it("writes hours as a clock and never shows 60 minutes", () => {
    assert.strictEqual(clockText(5.3), "05:18")
    assert.strictEqual(clockText(6.9999), "07:00")
  })
})
