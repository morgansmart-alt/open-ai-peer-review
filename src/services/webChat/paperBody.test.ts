import { describe, expect, it } from "vitest"
import { deliveryComplete, SERVER_SHORT_RATIO } from "./paperBody.ts"

describe("full-text fairness gate", () => {
  it("requires every character and every part, not a 70 percent share", () => {
    expect(SERVER_SHORT_RATIO).toBe(0.7)
    expect(deliveryComplete(70_000, 100_000, 1, 1)).toBe(false)
    expect(deliveryComplete(99_999, 100_000, 2, 2)).toBe(false)
    expect(deliveryComplete(100_000, 100_000, 1, 2)).toBe(false)
    expect(deliveryComplete(100_000, 100_000, 2, 2)).toBe(true)
  })
})
