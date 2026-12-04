import { deliveryLine } from "./paperBody.ts"

/** The background returns the page up to this length. A longer file is still reported by its real length. */
export const TEXT_PAGE_LIMIT = 2_000_000

/**
 * One Grok on X message. The box has held 32,000 raw characters.
 * Parts use 80,000, under the 100,000 paste limit, so a long paper is two or three turns instead of four or more.
 */
export const GROK_X_MESSAGE_CHARS = 80_000
/** A paper part that does not get a new OK within this time is sent once more. */
export const PART_REPLY_TIMEOUT_MS = 45_000

export function packTextPage(full: string, limit = TEXT_PAGE_LIMIT): { body: string; total: number } {
  if (full.length <= limit) return { body: full, total: full.length }
  const tail = Math.min(100_000, Math.floor(limit / 3))
  const head = Math.max(0, limit - tail)
  return {
    body: `${full.slice(0, head).trimEnd()}\n\n[AIR omitted a middle stretch of this long file.]\n\n${full.slice(-tail).trimStart()}`,
    total: full.length,
  }
}
/** A paper longer than this is trimmed, keeping the later sections. */
export const PAPER_SEND_CAP = 120_000

const SECTION_KIND =
  /^(?:#{1,6}\s+)?(?:\d+(?:\.\d+)*\s+)?(references|bibliography|works cited|appendix|appendices|supplementary|supplement|results|discussion|conclusions?|abstract|introduction|methods?)\b/i

type SectionKind = "references" | "appendix" | "results" | "discussion" | "conclusion" | "abstract" | "introduction" | "methods" | "other"

export interface PaperSection {
  title: string
  kind: SectionKind
  text: string
}

export interface FittedPaper {
  text: string
  sent: number
  source: number
  capped: boolean
  omitted: string[]
}

function kindOf(title: string): SectionKind {
  const match = title.match(SECTION_KIND)
  const word = (match?.[1] ?? "").toLowerCase()
  if (word === "references" || word === "bibliography" || word === "works cited") return "references"
  if (word === "appendix" || word === "appendices" || word === "supplementary" || word === "supplement") return "appendix"
  if (word === "results") return "results"
  if (word === "discussion") return "discussion"
  if (word.startsWith("conclusion")) return "conclusion"
  if (word === "abstract") return "abstract"
  if (word === "introduction") return "introduction"
  if (word.startsWith("method")) return "methods"
  return "other"
}

export function paperSections(paper: string): PaperSection[] {
  const lines = paper.split("\n")
  const sections: PaperSection[] = []
  let title = ""
  let kind: SectionKind = "other"
  let buffer: string[] = []
  const flush = () => {
    const text = buffer.join("\n").trim()
    if (text || title) sections.push({ title: title || "Opening", kind, text: [title, text].filter(Boolean).join("\n") })
  }
  for (const line of lines) {
    if (SECTION_KIND.test(line.trim()) && (buffer.length > 0 || title)) {
      flush()
      title = line.trim()
      kind = kindOf(title)
      buffer = []
      continue
    }
    if (!title && !buffer.length && SECTION_KIND.test(line.trim())) {
      title = line.trim()
      kind = kindOf(title)
      continue
    }
    buffer.push(line)
  }
  flush()
  return sections.filter((section) => section.text.trim())
}

/** Drop references and appendices first. If the paper is still too long, keep the ending sections. */
export function fitPaperText(paper: string, budget: number): FittedPaper {
  const source = paper.length
  if (source <= budget) return { text: paper, sent: source, source, capped: false, omitted: [] }
  const sections = paperSections(paper)
  const omitted: string[] = []
  const kept = sections.filter((section) => {
    if (section.kind === "references" || section.kind === "appendix") {
      omitted.push(section.title)
      return false
    }
    return true
  })
  const ordered = kept.length ? kept : sections
  let text = ordered.map((section) => section.text).join("\n\n")
  if (text.length > budget) {
    const late = ordered.filter((section) => section.kind === "results" || section.kind === "discussion" || section.kind === "conclusion")
    const early = ordered.filter((section) => section.kind !== "results" && section.kind !== "discussion" && section.kind !== "conclusion")
    const lateText = late.map((section) => section.text).join("\n\n")
    const room = Math.max(0, budget - lateText.length - 2)
    const earlyText = early.map((section) => section.text).join("\n\n")
    const earlyKept = room <= 0 ? "" : earlyText.length <= room ? earlyText : `${earlyText.slice(0, room).trimEnd()}\n\n[AIR shortened the earlier sections to keep the results, discussion, and conclusions.]`
    if (room <= 0 && early.length) omitted.push(...early.map((section) => section.title))
    text = [earlyKept, lateText.length > budget ? lateText.slice(lateText.length - budget) : lateText].filter(Boolean).join("\n\n")
    if (text.length > budget) text = text.slice(text.length - budget)
  }
  return { text: text.trim(), sent: text.trim().length, source, capped: true, omitted }
}

/** Characters of paper in one message, leaving room for the part header under the site's paste limit. */
export function messagePartSize(oneMessage: number): number {
  return Math.max(4_000, oneMessage - 800)
}

/** N = ceil(length / partSize). Empty text is zero parts. */
export function plannedPartCount(length: number, partSize: number): number {
  if (length <= 0) return 0
  return Math.ceil(length / Math.max(1, partSize))
}

/** Exact slices. Their lengths add up to the paper, and none is longer than partSize. */
export function paperParts(text: string, partSize: number): string[] {
  const size = Math.max(1, partSize)
  if (text.length <= size) return text ? [text] : []
  const parts: string[] = []
  let cursor = 0
  while (cursor < text.length) {
    const end = Math.min(text.length, cursor + size)
    parts.push(text.slice(cursor, end))
    cursor = end
  }
  return parts
}

export function omissionNote(omitted: string[]): string {
  if (!omitted.length) return ""
  return `AIR did not send these sections: ${omitted.join("; ")}. Do not penalise the paper for a section AIR cut. Score only the text you were given.`
}

/** A token no earlier OK can satisfy. Grok may add words around it. */
export function partAckToken(index: number, total: number, nonce: string): string {
  return `ACK AIR PART ${index}/${total} ${nonce}`
}

export function paperPartMessage(index: number, total: number, text: string, nonce = "air"): string {
  const token = partAckToken(index, total, nonce)
  return [`AIR PAPER PART ${index} of ${total}.`, `Reply exactly: ${token}`, "You may add words around that line. Do not review yet.", "", text].join("\n")
}

export function ackTokenInPrompt(prompt: string): string {
  return prompt.match(/ACK AIR PART \d+\/\d+ [a-z0-9]+/i)?.[0] ?? ""
}

/** True when this reply contains the part's own token, with or without extra words. */
export function replyHasAckToken(text: string, token: string): boolean {
  if (!text || !token) return false
  return text.replace(/\s+/g, " ").toUpperCase().includes(token.toUpperCase())
}

/** The part number written into an AIR paper-part prompt. */
export function partIndexFromPrompt(prompt: string): { index: number; total: number } | null {
  const match = prompt.match(/ACK AIR PART (\d+)\/(\d+)/i) || prompt.match(/AIR PAPER PART (\d+) of (\d+)/i)
  if (!match?.[1] || !match[2]) return null
  const index = Number(match[1])
  const total = Number(match[2])
  if (!index || !total) return null
  return { index, total }
}

/**
 * A part is acknowledged when the reply names that part.
 * The exact token counts, and so does `RECEIVED n` or an `ACK` that names the same n.
 * Extra words are allowed. A bare OK, or an acknowledgement of a different part, does not count.
 */
export function replyAcksPart(text: string, index: number, total: number, token: string): boolean {
  if (replyHasAckToken(text, token)) return true
  const compact = text.replace(/\s+/g, " ").trim()
  if (!compact || !index) return false
  const received = compact.match(/\bRECEIVED(?:\s+(?:FILES|INSTRUCTIONS))?\s+(\d+)\b/i)
  if (received && Number(received[1]) === index) return true
  const named = compact.match(/\bACK(?:\s+AIR)?(?:\s+PART)?\s+(\d+)(?:\s*\/\s*(\d+))?\b/i)
  if (named && Number(named[1]) === index && (!named[2] || Number(named[2]) === total)) return true
  const fraction = compact.match(/\b(\d+)\s*\/\s*(\d+)\s+ACK\b/i)
  if (fraction && Number(fraction[1]) === index && Number(fraction[2]) === total) return true
  return false
}

export interface PaperDelivery {
  texts: string[]
  notice: string
  sent: number
  parts: number
  extracted: number
  /** Paper characters in each part message, in order. Headers are not included. */
  partChars: number[]
}

/** The whole paper. Part count is ceil(length / partSize). Nothing is dropped to fit a fixed part count. */
export function paperDeliveryPlan(options: {
  url: string
  instructions: string
  paper: string
  sourceChars: number
  oneMessage: number
  prompt: (url: string, instructions: string, paper?: string, note?: string) => string
  nonce?: string
}): PaperDelivery {
  const paper = options.paper
  const extracted = paper.length
  const nonce = options.nonce || "air"
  const partSize = messagePartSize(options.oneMessage)
  const parts = paper.length <= partSize ? (paper ? [paper] : []) : paperParts(paper, partSize)
  const sent = parts.reduce((sum, part) => sum + part.length, 0)
  const combined = paper.length + options.instructions.length + 1_500
  const onePiece = parts.length <= 1 && combined <= options.oneMessage
  const acked = onePiece && sent >= extracted && extracted > 0 ? 1 : 0
  const notice = deliveryLine(onePiece ? sent : 0, extracted, acked, parts.length)
  if (onePiece) {
    return {
      texts: [options.prompt(options.url, options.instructions, parts[0] ?? "", "")],
      notice,
      sent,
      parts: parts.length,
      extracted,
      partChars: parts.map((part) => part.length),
    }
  }
  return {
    texts: [
      ...parts.map((part, index) => paperPartMessage(index + 1, parts.length, part, nonce)),
      options.prompt(options.url, options.instructions, "", "The paper text was sent in the messages above."),
    ],
    notice,
    sent,
    parts: parts.length,
    extracted,
    partChars: parts.map((part) => part.length),
  }
}
