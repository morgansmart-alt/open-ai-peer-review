import { describe, expect, it } from "vitest"
import { assessCoverage, assessLookedUpPaper, deliveryComplete, proseLine, SERVER_SHORT_RATIO } from "./paperBody.ts"

describe("full-text fairness gate", () => {
  it("requires every character and every part, not a 70 percent share", () => {
    expect(SERVER_SHORT_RATIO).toBe(0.7)
    expect(deliveryComplete(70_000, 100_000, 1, 1)).toBe(false)
    expect(deliveryComplete(99_999, 100_000, 2, 2)).toBe(false)
    expect(deliveryComplete(100_000, 100_000, 1, 2)).toBe(false)
    expect(deliveryComplete(100_000, 100_000, 2, 2)).toBe(true)
  })

  it("accepts a short paper when every page, including the last, is in the extract", () => {
    const text = "The note states the claim, the method, and the limit. ".repeat(90)
    expect(text.length).toBeGreaterThan(4_000)
    expect(text.length).toBeLessThan(6_000)
    const verdict = assessCoverage({ text, sourcePages: 4, pagesRead: 4, pagesWithText: 4, lastPageReached: true })
    expect(verdict.refuse).toBe(false)
    expect(verdict.message).toBe("")
  })

  it("rejects an abstract-only extract of a long paper", () => {
    const text = `Abstract. ${"The study mentions a result. ".repeat(40)}`
    expect(text.length).toBeGreaterThan(1_000)
    expect(text.length).toBeLessThan(2_500)
    const verdict = assessCoverage({
      text,
      sourcePages: 40,
      pagesRead: 1,
      pagesWithText: 1,
      lastPageReached: false,
      paperTextChars: 80_000,
      abstractLanding: true,
    })
    expect(verdict.refuse).toBe(true)
    expect(verdict.message).toContain("does not cover the paper")
    expect(verdict.message).toContain("abstract")
  })

  it("accepts a table-heavy paper with a low prose ratio when the pages are complete", () => {
    const text = Array.from({ length: 40 }, (_, row) => `x${row} 0.12 1.40e-3 88 0.02`).join("\n")
    const lines = text.split("\n")
    const proseRatio = lines.filter((line) => proseLine(line)).length / lines.length
    expect(proseRatio).toBeLessThan(0.35)
    const verdict = assessCoverage({
      text,
      sourcePages: 6,
      pagesRead: 6,
      pagesWithText: 6,
      lastPageReached: true,
      paperTextChars: text.length,
    })
    expect(verdict.refuse).toBe(false)
  })

  it("does not report 0 characters when coverage carries an empty text field", () => {
    const text = "A".repeat(20_000)
    const verdict = assessLookedUpPaper({
      text,
      coverage: { text: "", sourcePages: 11, pagesRead: 11, pagesWithText: 11, lastPageReached: true },
      paperTextChars: 29_380,
    })
    expect(verdict.refuse).toBe(false)
    expect(verdict.message).toBe("")
    expect(verdict.chars).toBe(20_000)
  })

  it("shows the download error for an empty extract instead of the coverage line", () => {
    const failure = "The PDF could not be read (HTTP 200, content-type text/html, Invalid PDF structure)."
    const verdict = assessLookedUpPaper({
      text: "",
      coverage: { text: "", sourcePages: 11, pagesRead: 11, pagesWithText: 0, lastPageReached: false },
      paperTextChars: 29_380,
      failure,
    })
    expect(verdict.refuse).toBe(true)
    expect(verdict.message).toBe(failure)
    expect(verdict.message).toContain("HTTP 200")
    expect(verdict.message).toContain("content-type text/html")
    expect(verdict.message).not.toContain("does not cover")
  })
})
