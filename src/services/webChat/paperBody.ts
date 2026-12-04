/** Kept so older panel lines can still be recognised. Size and prose ratio no longer refuse a paper. */
export const MIN_BODY_CHARS = 5_000
/** Share of non-empty lines that read as sentences. Reported, not used to refuse. */
export const MIN_PROSE_RATIO = 0.35
/** A server extract shorter than this fraction of the local PDF is called out. It is not the send gate. */
export const SERVER_SHORT_RATIO = 0.7

export const THIN_BODY_MESSAGE = "Extracted text is too thin to be the paper body. AIR will not send it to the chat."
export const INCOMPLETE_TEXT_MESSAGE = "Extracted text does not cover the paper. AIR will not send it to the chat."
export const ABSTRACT_ONLY_LABEL = "Abstract only"

export interface PaperCoverage {
  text: string
  /** Pages in the source PDF or HTML. */
  sourcePages?: number
  /** Pages AIR actually read, including the last one when this equals sourcePages. */
  pagesRead?: number
  /** Pages whose extract was not empty. */
  pagesWithText?: number
  /** The last source page contributed text, so the references at the end are in the extract. */
  lastPageReached?: boolean
  /** Characters of the paper-text copy for this same record. */
  paperTextChars?: number
  /** The fetch was an abstract or landing page, not the article. */
  abstractLanding?: boolean
}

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

function bodyStats(text: string, pages?: PageCoverage): Pick<BodyAssessment, "chars" | "proseRatio" | "pagesWithTextRatio"> {
  const chars = text.replace(/\s+/g, "").length
  const lines = text.split(/\n/).map((line) => line.trim()).filter(Boolean)
  const prose = lines.filter((line) => proseLine(line)).length
  return {
    chars,
    proseRatio: lines.length === 0 ? 0 : prose / lines.length,
    pagesWithTextRatio: pages && pages.total > 0 ? pages.withText / pages.total : null,
  }
}

/**
 * A paper is complete when the extract reaches the last page and matches the
 * paper-text copy for the same record. Length and prose ratio do not decide it.
 * A 5,000-character note that covers its pages passes. A 2,000-character abstract
 * of a 40-page paper does not.
 */
/**
 * Look up's gate. A coverage object must not replace the extracted text:
 * an empty `coverage.text` used to make every paper look like 0 characters.
 * A real empty extract is the download or parser error, not the coverage line.
 */
export function assessLookedUpPaper(input: {
  text: string
  coverage?: Partial<PaperCoverage>
  paperTextChars?: number
  abstractLanding?: boolean
  failure?: string
}): BodyAssessment {
  if (input.text.length === 0) {
    const message = input.failure?.trim() || "The PDF produced no text."
    return { chars: 0, proseRatio: 0, pagesWithTextRatio: null, refuse: true, abstractOnly: false, message }
  }
  const coverage: Partial<PaperCoverage> = { ...input.coverage }
  delete coverage.text
  return assessCoverage({
    ...coverage,
    text: input.text,
    paperTextChars: input.paperTextChars ?? coverage.paperTextChars,
    abstractLanding: input.abstractLanding ?? coverage.abstractLanding,
  })
}

export function assessCoverage(input: PaperCoverage): BodyAssessment {
  const stats = bodyStats(input.text, input.sourcePages != null && input.pagesWithText != null ? { total: input.sourcePages, withText: input.pagesWithText } : undefined)
  const reasons: string[] = []
  if (input.abstractLanding) reasons.push("the text is an abstract, not the paper")
  if (input.sourcePages != null && input.pagesRead != null && input.pagesRead < input.sourcePages) {
    reasons.push(`read ${input.pagesRead} of ${input.sourcePages} pages`)
  }
  if (input.sourcePages != null && input.sourcePages > 1 && input.lastPageReached === false) {
    reasons.push("the last page was not in the extract")
  }
  if (input.sourcePages != null && input.sourcePages >= 8 && stats.chars < 2_500 && (input.pagesWithText ?? 1) <= 2) {
    reasons.push(`a ${stats.chars.toLocaleString("en-US")}-character extract does not cover ${input.sourcePages} pages`)
  }
  if (input.paperTextChars != null && input.paperTextChars >= 8_000 && input.text.length < input.paperTextChars * 0.5) {
    reasons.push(`extracted ${input.text.length.toLocaleString("en-US")} characters against ${input.paperTextChars.toLocaleString("en-US")} on the paper-text copy`)
  }
  const refuse = reasons.length > 0
  return {
    ...stats,
    refuse,
    abstractOnly: Boolean(input.abstractLanding),
    message: refuse ? `${INCOMPLETE_TEXT_MESSAGE} (${reasons.join("; ")}).` : "",
  }
}

export function assessPaperBody(text: string, pages?: PageCoverage, kind: "body" | "abstract" = "body"): BodyAssessment {
  const stats = bodyStats(text, pages)
  if (kind === "abstract") {
    return { ...stats, refuse: true, abstractOnly: true, message: `${INCOMPLETE_TEXT_MESSAGE} (the text is an abstract, not the paper).` }
  }
  if (!pages) return { ...stats, refuse: false, abstractOnly: false, message: "" }
  return assessCoverage({
    text,
    sourcePages: pages.total,
    pagesRead: pages.total,
    pagesWithText: pages.withText,
    lastPageReached: pages.total > 0 && pages.withText >= pages.total,
  })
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
