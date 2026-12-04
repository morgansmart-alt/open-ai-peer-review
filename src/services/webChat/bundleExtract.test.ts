import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import { afterAll, describe, expect, it } from "vitest"

const here = dirname(fileURLToPath(import.meta.url))
const fixturePath = join(here, "fixtures/air-fixture.pdf")
const bundlePath = join(here, "../../../extension/build/review.js")
const fixture = readFileSync(fixturePath)
const expected = "AIR fixture yield 1.8 litres"

describe("built extension bundle", () => {
  const dir = mkdtempSync(join(tmpdir(), "air-bundle-"))
  afterAll(() => {
    rmSync(dir, { recursive: true, force: true })
  })

  it("extracts the fixture PDF inside Chrome, not an empty stub", async () => {
    writeFileSync(join(dir, "review.js"), readFileSync(bundlePath))
    writeFileSync(
      join(dir, "index.html"),
      "<!doctype html><meta charset=\"utf-8\"><script>globalThis.__AIR_PDF_PROBE__=true</script><script src=\"./review.js\"></script>",
    )
    const browser = await chromium.launch({ channel: "chrome", headless: true })
    try {
      const page = await browser.newPage()
      const errors: string[] = []
      page.on("pageerror", (error) => errors.push(String(error)))
      await page.goto(`file://${join(dir, "index.html")}`)
      const result = await page.evaluate(async (bytes: number[]) => {
        const probe = globalThis as { __airExtractPdfText?: (data: Uint8Array) => Promise<{ text: string; sourcePages: number; pagesWithText: number }> }
        const extract = probe.__airExtractPdfText
        if (typeof extract !== "function") return { ok: false as const, error: "the built bundle did not expose the extractor" }
        const out = await extract(new Uint8Array(bytes))
        return { ok: true as const, chars: out.text.length, pages: out.sourcePages, withText: out.pagesWithText, text: out.text }
      }, Array.from(fixture))
      expect(errors.filter((error) => !error.includes("Missing panel root"))).toEqual([])
      expect(result.ok, result.ok ? "" : result.error).toBe(true)
      if (!result.ok) return
      expect(result).toMatchObject({ chars: expected.length, pages: 1, withText: 1, text: expected })
      expect(result.chars).toBeGreaterThan(0)
    } finally {
      await browser.close()
    }
  }, 60_000)
})
