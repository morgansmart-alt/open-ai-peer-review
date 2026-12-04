import type { CrossrefWork } from "./pdfPaper.ts"

/** Shown when Look up cannot read the paper itself. An abstract is never substituted. */
export const FULL_TEXT_MISSING = "Full text was not found. AIR will not review an abstract alone."

export const UNPAYWALL_EMAIL = "air-peer-review@users.noreply.github.com"

export function unpaywallUrl(doi: string): string {
  return `https://api.unpaywall.org/v2/${encodeURIComponent(doi)}?email=${encodeURIComponent(UNPAYWALL_EMAIL)}`
}

export function openAlexUrl(doi: string): string {
  return `https://api.openalex.org/works/https://doi.org/${encodeURIComponent(doi)}`
}

function pushUrl(urls: string[], value: string): void {
  const clean = value.trim()
  if (!clean.startsWith("https://") || urls.includes(clean)) return
  urls.push(clean)
}

function mdpiPdf(landing: string): string {
  const base = landing.replace(/\/+$/, "").replace(/\/(?:htm|html|pdf)$/i, "")
  return `${base}/pdf`
}

function copernicusPdf(landing: string): string {
  const match = landing.match(/https:\/\/([a-z0-9]+)\.copernicus\.org\/articles\/(\d+)\/(\d+)\/(\d+)/i)
  if (!match) return landing.replace(/\/+$/, "").endsWith(".pdf") ? landing : `${landing.replace(/\/+$/, "")}.pdf`
  const [, journal, volume, issue, article] = match
  return `https://${journal}.copernicus.org/articles/${volume}/${issue}/${article}/${journal}-${volume}-${issue}-${article}.pdf`
}

function iopPdf(doiOrLanding: string): string {
  const doi = doiOrLanding.match(/10\.1088\/\S+/)?.[0]?.replace(/\/pdf$/i, "")
  if (doi) return `https://iopscience.iop.org/article/${doi}/pdf`
  return doiOrLanding.replace(/\/+$/, "").replace(/\/pdf$/i, "") + "/pdf"
}

function naturePdf(landing: string): string {
  return landing.replace(/\/+$/, "").replace(/\.pdf$/i, "") + ".pdf"
}

/** Publisher PDF addresses for an open paper. Order is the order AIR tries them. */
export function publisherPdfCandidates(doi: string, work: { URL?: string; link?: CrossrefWork["link"] }): string[] {
  const urls: string[] = []
  const landing = (work.URL ?? "").trim()
  for (const item of work.link ?? []) {
    const url = item.URL ?? ""
    const type = (item["content-type"] ?? "").toLowerCase()
    if (/ore\.eu\/.*\/download\//i.test(url)) continue
    if (type.includes("pdf") || /(?:\.pdf(?:$|[?#])|\/pdf(?:$|[?#]))/i.test(url)) pushUrl(urls, url)
  }
  if (/mdpi\.com/i.test(landing)) pushUrl(urls, mdpiPdf(landing))
  if (/copernicus\.org/i.test(landing)) pushUrl(urls, copernicusPdf(landing))
  if (/iopscience\.iop\.org|10\.1088\//i.test(`${landing} ${doi}`)) pushUrl(urls, iopPdf(landing.includes("iopscience.iop.org") ? landing : doi))
  if (/nature\.com\/articles\//i.test(landing)) pushUrl(urls, naturePdf(landing))
  if (/springeropen\.com|springer\.com\/article\//i.test(landing)) pushUrl(urls, naturePdf(landing))
  return urls
}

function httpsUrl(value: unknown): string {
  return typeof value === "string" && value.startsWith("https://") ? value : ""
}

/** Open PDFs from Unpaywall. The best location comes first, then any other repository copy. */
export function pdfsFromUnpaywall(payload: unknown): string[] {
  if (!payload || typeof payload !== "object") return []
  const record = payload as { best_oa_location?: { url_for_pdf?: unknown }; oa_locations?: { url_for_pdf?: unknown }[] }
  const urls: string[] = []
  const push = (value: unknown) => {
    const url = httpsUrl(value)
    if (url && !urls.includes(url)) urls.push(url)
  }
  push(record.best_oa_location?.url_for_pdf)
  for (const location of record.oa_locations ?? []) push(location.url_for_pdf)
  return urls
}

/** Unpaywall's first open PDF. A missing location is an empty string. */
export function pdfFromUnpaywall(payload: unknown): string {
  return pdfsFromUnpaywall(payload)[0] ?? ""
}

/** OpenAlex's best open PDF, used for Elsevier and other publishers Crossref does not link. */
export function pdfFromOpenAlex(payload: unknown): string {
  if (!payload || typeof payload !== "object") return ""
  const best = (payload as { best_oa_location?: { pdf_url?: unknown } }).best_oa_location
  return httpsUrl(best?.pdf_url)
}
