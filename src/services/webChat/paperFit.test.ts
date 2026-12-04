import { describe, expect, it } from "vitest"
import { ackTokenInPrompt, fitPaperText, GROK_X_MESSAGE_CHARS, messagePartSize, omissionNote, packTextPage, paperDeliveryPlan, paperPartMessage, paperParts, partAckToken, plannedPartCount, replyAcksPart, replyHasAckToken } from "./paperFit.ts"
import { linkReadingPrompt } from "./paperText.ts"
import { thinExtract } from "./standalone.ts"

describe("long paper text", () => {
  it("keeps the results and drops the references when the paper is longer than the send cap", () => {
    const paper = [
      "Abstract",
      "A short abstract of the study.",
      "1 Introduction",
      "The coast is the setting.",
      "2 Methods",
      "M".repeat(80),
      "2.3 Results",
      "The measured yield is 1.8 litres.",
      "3 Discussion",
      "The yield holds in the dry season.",
      "4 Conclusions",
      "The method can be repeated.",
      "References",
      "R".repeat(80),
    ].join("\n")
    const fitted = fitPaperText(paper, 220)
    expect(fitted.capped).toBe(true)
    expect(fitted.text).toContain("The measured yield is 1.8 litres.")
    expect(fitted.text).toContain("The method can be repeated.")
    expect(fitted.text).not.toContain("R".repeat(40))
    expect(fitted.omitted.some((title) => /references/i.test(title))).toBe(true)
    expect(fitted.sent).toBeLessThanOrEqual(220)
    expect(omissionNote(fitted.omitted)).toContain("Do not penalise")
    const parts = paperParts(`${"alpha ".repeat(30)}`, 40)
    expect(parts.length).toBeGreaterThan(1)
    expect(paperPartMessage(1, parts.length, parts[0] ?? "", "n1")).toContain("ACK AIR PART 1/")
    const packed = packTextPage(`${"A".repeat(50)}${"Z".repeat(50)}`, 40)
    expect(packed.total).toBe(100)
    expect(packed.body.startsWith("A")).toBe(true)
    expect(packed.body.endsWith("Z")).toBe(true)
    expect(packed.body).toContain("omitted a middle stretch")
    const heavy = `${paper}\nReferences\n${"Smith 2019. ".repeat(12_000)}`
    const trimmed = paperDeliveryPlan({
      url: "https://example.test/paper-text?id=1",
      instructions: "Score the paper.",
      paper: heavy,
      sourceChars: heavy.length,
      oneMessage: GROK_X_MESSAGE_CHARS,
      prompt: linkReadingPrompt,
    })
    expect(trimmed.texts.some((text) => text.includes("The measured yield is 1.8 litres."))).toBe(true)
    expect(trimmed.texts.join("\n")).toContain("Smith 2019.")
    expect(trimmed.sent).toBe(heavy.length)
    expect(trimmed.parts).toBe(plannedPartCount(heavy.length, messagePartSize(GROK_X_MESSAGE_CHARS)))
    expect(trimmed.notice).toContain("sent ")
    const long = `2.3 Results\nThe measured yield is 1.8 litres.\n${"Finding ".repeat(5000)}`
    const split = paperDeliveryPlan({
      url: "https://example.test/paper-text?id=1",
      instructions: "Score the paper.",
      paper: long,
      sourceChars: long.length,
      oneMessage: 20_000,
      prompt: linkReadingPrompt,
    })
    expect(split.texts.length).toBeGreaterThan(1)
    expect(split.texts[0]).toContain("ACK AIR PART 1/")
    expect(split.texts.some((text) => text.includes("The measured yield is 1.8 litres."))).toBe(true)
    expect(split.texts.at(-1)).toContain("sent in the messages above")
    expect(split.notice).toBe(`sent 0 of ${long.length.toLocaleString("en-US")} chars, 0/${split.parts} parts`)
    const firstToken = ackTokenInPrompt(split.texts[0] ?? "")
    const secondToken = ackTokenInPrompt(split.texts[1] ?? "")
    expect(firstToken).not.toBe(secondToken)
    expect(replyHasAckToken(`Received. ${secondToken}. I will wait.`, secondToken)).toBe(true)
    expect(replyHasAckToken("OK", secondToken)).toBe(false)
    expect(split.parts).toBe(plannedPartCount(long.length, messagePartSize(20_000)))
    expect(split.parts).toBeGreaterThan(1)
    const sentence = "The global carbon budget reports fossil emissions and the land sink. "
    const carbon = sentence.repeat(Math.ceil(429_104 / sentence.length))
    const grokPart = messagePartSize(48_000)
    const carbonPlan = paperDeliveryPlan({
      url: "https://example.test/paper-text?id=1",
      instructions: "Score the paper.",
      paper: carbon,
      sourceChars: carbon.length,
      oneMessage: 48_000,
      prompt: linkReadingPrompt,
    })
    expect(carbon.length).toBeGreaterThan(429_000)
    expect(carbonPlan.parts).toBe(plannedPartCount(carbon.length, grokPart))
    expect(carbonPlan.parts).toBeGreaterThan(3)
    expect(carbonPlan.sent).toBe(carbon.length)
    expect(carbonPlan.partChars.reduce((sum, count) => sum + count, 0)).toBe(carbon.length)
    expect(carbonPlan.texts.filter((text) => text.includes("ACK AIR PART"))).toHaveLength(carbonPlan.parts)
    expect(carbonPlan.notice).toContain(`0/${carbonPlan.parts} parts`)
    expect(carbonPlan.notice).not.toContain("0/1 parts")
    expect(GROK_X_MESSAGE_CHARS).toBe(80_000)
    expect(GROK_X_MESSAGE_CHARS).toBeLessThan(100_000)
    expect(thinExtract("axis kWh label ".repeat(20), 8)).toBe(true)
    expect(thinExtract("A full page of prose. ".repeat(400), 8)).toBe(false)
  })

  it("accepts RECEIVED n and ACK variants only for the part that was asked", () => {
    const token = partAckToken(2, 6, "n4")
    expect(replyAcksPart("RECEIVED 2", 2, 6, token)).toBe(true)
    expect(replyAcksPart("Received 2. I have that part and will wait.", 2, 6, token)).toBe(true)
    expect(replyAcksPart("RECEIVED FILES 2", 2, 6, token)).toBe(true)
    expect(replyAcksPart("ACK 2", 2, 6, token)).toBe(true)
    expect(replyAcksPart("ack part 2/6, stored.", 2, 6, token)).toBe(true)
    expect(replyAcksPart(`Noted. ${token}. Waiting for the next part.`, 2, 6, token)).toBe(true)
    expect(replyAcksPart("RECEIVED 1", 2, 6, token)).toBe(false)
    expect(replyAcksPart("ACK 6", 2, 6, token)).toBe(false)
    expect(replyAcksPart("ACK 2/5", 2, 6, token)).toBe(false)
    expect(replyAcksPart("OK", 2, 6, token)).toBe(false)
  })
})
