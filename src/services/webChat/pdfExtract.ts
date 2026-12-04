import { extractText } from "unpdf"
import { capExtractedText, PDF_PAGE_CAP, TRUNCATION_MARK } from "./pdfPaper.ts"

export interface PdfExtract {
  text: string
  truncated: boolean
  sourcePages: number
  pagesRead: number
  pagesWithText: number
  /** True when the last page of the PDF is inside the extract. */
  lastPageReached: boolean
}

/** Server-side PDF text. unpdf runs in Node and in the Deno edge function. */
export async function extractPdfText(bytes: Uint8Array, cap?: number, pageCap = PDF_PAGE_CAP): Promise<PdfExtract> {
  const extracted = await extractText(bytes, { mergePages: false })
  const pages = (Array.isArray(extracted.text) ? extracted.text : [extracted.text]).map((page) => page.trim())
  const sourcePages = extracted.totalPages || pages.length
  const limit = Math.max(1, pageCap)
  const read = pages.slice(0, limit)
  const pagesRead = Math.min(sourcePages, read.length)
  const pagesWithText = read.filter(Boolean).length
  const lastPageReached = sourcePages > 0 && pagesRead >= sourcePages && Boolean(read[sourcePages - 1] ?? read.at(-1))
  const capped = capExtractedText(read.filter(Boolean).join("\n\n"), cap)
  const truncated = capped.truncated || sourcePages > limit
  const text = truncated && !capped.text.includes(TRUNCATION_MARK) ? `${capped.text}\n\n${TRUNCATION_MARK}` : capped.text
  return { text, truncated, sourcePages, pagesRead, pagesWithText, lastPageReached }
}
