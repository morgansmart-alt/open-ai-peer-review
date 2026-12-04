/** Minimum characters before an extract can be the paper body. */
export const MIN_BODY_CHARS = 5_000
/** Share of non-empty lines that must read as sentences, not axis labels or keywords. */
export const MIN_PROSE_RATIO = 0.35
/** Share of PDF pages that must contain text. Figure-only pages fail this. */
export const MIN_PAGES_WITH_TEXT = 0.4
/** A server extract shorter than this fraction of the local PDF is called out. */
export const SERVER_SHORT_RATIO = 0.7

export const THIN_BODY_MESSAGE = "Extracted text is too thin to be the paper body. AIR will not send it to the chat."
export const ABSTRACT_ONLY_LABEL = "Abstract only"

export interface PageCoverage {
  total: number
  withText: number
}

export interface BodyAssessment {
  chars: number
  proseRatio: number
  pagesWithTextRatio: number | null
  /** The extract is not the paper. Do not open the chat. */
  refuse: boolean
  /** Metadata or an abstract. A review may run. The leaderboard send stays closed. */
  abstractOnly: boolean
  message: string
}

export function proseLine(line: string): boolean {
  const trimmed = line.trim()
  if (trimmed.length < 40) return false
  const words = trimmed.split(/\s+/).filter((word) => /[A-Za-z]{2,}/.test(word))
  return words.length >= 8
}

export function assessPaperBody(text: string, pages?: PageCoverage, kind: "body" | "abstract" = "body"): BodyAssessment {
  const chars = text.replace(/\s+/g, "").length
  const lines = text.split(/\n/).map((line) => line.trim()).filter(Boolean)
  const prose = lines.filter((line) => proseLine(line)).length
  const proseRatio = lines.length === 0 ? 0 : prose / lines.length
  const pagesWithTextRatio = pages && pages.total > 0 ? pages.withText / pages.total : null
  const short = chars < MIN_BODY_CHARS
  const labels = lines.length >= 4 && proseRatio < MIN_PROSE_RATIO
  const sparsePages = pagesWithTextRatio !== null && (pages?.total ?? 0) >= 2 && pagesWithTextRatio < MIN_PAGES_WITH_TEXT
  if (kind === "abstract") {
    return {
      chars,
      proseRatio,
      pagesWithTextRatio,
      refuse: false,
      abstractOnly: true,
      message: abstractOnlyLine(chars),
    }
  }
  const refuse = short || labels || sparsePages
  const detail = [
    `${chars.toLocaleString("en-US")} characters`,
    `${Math.round(proseRatio * 100)}% prose lines`,
    pagesWithTextRatio === null ? "" : `text on ${pages?.withText ?? 0} of ${pages?.total ?? 0} pages`,
  ].filter(Boolean).join(", ")
  return {
    chars,
    proseRatio,
    pagesWithTextRatio,
    refuse,
    abstractOnly: false,
    message: refuse ? `${THIN_BODY_MESSAGE} (${detail}). A figure or scanned PDF needs a text file of the paper.` : "",
  }
}

export function abstractOnlyLine(chars: number): string {
  return `${ABSTRACT_ONLY_LABEL} (${chars.toLocaleString("en-US")} chars)`
}

/** Panel line for a delivery. X and Y are paper characters, not the composer message. */
export function deliveryLine(sent: number, extracted: number, acked: number, parts: number): string {
  return `sent ${sent.toLocaleString("en-US")} of ${extracted.toLocaleString("en-US")} chars, ${acked}/${parts} parts`
}

/**
 * Paper characters present in a verified composer message.
 * The message also holds the prompt, so the composer length is not the paper length.
 */
export function verifiedPaperChars(chunk: string, paper: string): number {
  if (!paper || !chunk) return 0
  if (chunk.includes(paper)) return paper.length
  let low = 0
  let high = paper.length
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    if (chunk.includes(paper.slice(0, mid))) low = mid
    else high = mid - 1
  }
  if (low > 0) return low
  const body = chunk.split("\n\n").pop() ?? ""
  if (body && paper.includes(body)) return body.length
  return 0
}

export function deliveryComplete(sent: number, extracted: number, acked: number, parts: number): boolean {
  return extracted > 0 && sent >= extracted && parts > 0 && acked >= parts
}

export function serverShorterWarning(serverChars: number, localChars: number): string {
  if (localChars <= 0 || serverChars <= 0) return ""
  if (serverChars >= localChars * SERVER_SHORT_RATIO) return ""
  return `The paper-text copy is shorter than the PDF opened here (${serverChars.toLocaleString("en-US")} vs ${localChars.toLocaleString("en-US")} characters).`
}

/** While the link field is focused, a re-render keeps the characters the person typed. */
export function linkDraft(modelValue: string, typed: string | null, focused: boolean): string {
  if (focused && typed !== null) return typed
  return modelValue
}

export function panelResult<T>(latest: T | null, lookupInProgress: boolean): T | null {
  return lookupInProgress ? null : latest
}
