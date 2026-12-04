import { webChatProvider } from "./adapters/index.ts"
import { officialCriteria } from "../src/domain/officialCriteria.ts"
import { readingCriteria } from "../src/domain/profiles.ts"
import { acceptWebChatResult } from "../src/services/webChat/accept.ts"
import { webChatModelId } from "../src/services/webChat/chatModel.ts"
import { extractPdfText } from "../src/services/webChat/pdfExtract.ts"
import { documentsForPaper, type PaperRead } from "../src/services/webChat/pdfPaper.ts"
import { WEB_CHAT_PDF_PAGES } from "../src/services/webChat/packet.ts"
import { EXTENSION_SOURCE, PAGE_SOURCE, PROTOCOL_VERSION } from "../src/services/webChat/protocol.ts"
import { globalGoalsSendNote, patchReviewProgress, recordStep, renderReviewApp, type ReviewModel, type StepLogEntry } from "../src/services/webChat/reviewView.ts"
import { defendedFromReply } from "../src/services/webChat/defence.ts"
import { defenceRoundCounts, runSummary } from "../src/services/webChat/runSummary.ts"
import { FETCHED_TEXT_MISMATCH, FULL_TEXT_MISSING, normalizePublicationLink, resolvePublication, shouldUseFetchedText, textFromArticleXml, type PublicationPreview } from "../src/services/webChat/publication.ts"
import { analysisToStore, reviewAnalysis } from "../src/services/jsonText.ts"
import { assessLookedUpPaper, INCOMPLETE_TEXT_MESSAGE, linkDraft, panelResult, serverShorterWarning, THIN_BODY_MESSAGE, type PaperCoverage } from "../src/services/webChat/paperBody.ts"
import { choosePaperTextPage, copiedFileChars, fullTextPanelLine, pdfBodyChars, paperTextRecordId } from "../src/services/webChat/paperText.ts"
import { alreadyOnBoardMessage, publishedStatus, submissionFromReview } from "../src/services/webChat/submission.ts"
import { postWebChatSubmission } from "../src/services/webChat/submit.ts"
import {
  appendResult,
  localPaperRecord,
  THIN_EXTRACT_WARNING,
  thinExtract,
  exportBundle,
  ONBOARD_STORAGE_KEY,
  packetForLocalPaper,
  PUBLISHED_STORAGE_KEY,
  publishedResultKey,
  rememberedSendState,
  RESULT_STORAGE_KEY,
  resultCard,
  storedLocalReview,
} from "../src/services/webChat/standalone.ts"
import { uid } from "../src/services/hash.ts"
import type { StoredReview } from "../src/domain/types.ts"

type HeldPaper = { filename: string; text: string; note?: string; coverage?: Omit<PaperCoverage, "text"> }

// The built-bundle test sets this before the script runs. The side panel does not.
if ((globalThis as { __AIR_PDF_PROBE__?: boolean }).__AIR_PDF_PROBE__) {
  ;(globalThis as { __airExtractPdfText?: typeof extractPdfText }).__airExtractPdfText = extractPdfText
}

const root = document.querySelector("#app")
if (!root || !(root instanceof HTMLElement)) throw new Error("Missing panel root")

let providerId = "grok"
let profileId = "device"
let file: File | null = null
let link = ""
let publication: PublicationPreview | null = null
let defend = true
let defenceRounds = 2
let selected = new Set<string>()
let showOnboarding = true
let status = ""
let error = ""
let busy = false
let stepLog: StepLogEntry[] = []
let confirmThin = false
let hideResult = false
let textStatus = ""
let reviews: StoredReview[] = []
let sendState: Record<string, "sending" | "published" | "duplicate"> = {}
let sendNotes: Record<string, string> = {}
let publishedKeys: Record<string, "published" | "duplicate"> = {}
let requestId = ""
let pendingPaper: HeldPaper | null = null

function rememberStep(step: string, stepStatus: string, detail = ""): StepLogEntry[] {
  const at = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  return recordStep(stepLog, { at, step, status: stepStatus, ...(detail ? { detail } : {}) })
}

function storageGet(key: string): Promise<unknown> {
  return new Promise((resolve) => {
    chrome.storage.local.get(key, (data) => resolve(data?.[key]))
  })
}

function storageSet(key: string, value: unknown): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [key]: value }, () => resolve())
  })
}

function historyItem(review: StoredReview) {
  const card = resultCard(review)
  return {
    id: review.id,
    title: review.title,
    overall: card.overall,
    doi: review.doi === "local-file" ? "" : review.doi,
    url: review.paperUrl,
    site: review.modelId,
    model: review.modelId,
    createdAt: review.createdAt,
    mismatch: Boolean(card.mismatch),
    selected: selected.has(review.id),
    sendState: sendState[review.id] || rememberedSendState(review, publishedKeys),
    sendNote: sendNotes[review.id] || "",
    abstractOnly: Boolean(review.abstractOnly),
  }
}

function paint(): void {
  const field = document.getElementById("publication-link")
  const live = field instanceof HTMLInputElement ? field.value : null
  const focused = field instanceof HTMLInputElement && document.activeElement === field
  if (live !== null) link = linkDraft(link, live, true)
  if (focused) {
    patchReviewProgress(root as HTMLElement, status, stepLog)
    return
  }
  const latest = reviews[0]
  renderReviewApp(
    root as HTMLElement,
    {
      showOnboarding,
      providerId,
      profileId,
      fileName: file?.name ?? "",
      link,
      publication: publication ? { title: publication.title, authors: publication.authors, doi: publication.doi, url: publication.url, textStatus } : null,
      defend,
      defenceRounds,
      status,
      error,
      busy,
      confirmThin,
      stepLog,
      result: panelResult(latest ? resultCard(latest) : null, hideResult),
      history: reviews.map(historyItem),
    } satisfies ReviewModel,
    {
      onDismissOnboarding() {
        showOnboarding = false
        void storageSet(ONBOARD_STORAGE_KEY, true)
        paint()
      },
      onProvider(id) {
        providerId = id
        paint()
      },
      onProfile(id) {
        profileId = id
        paint()
      },
      onFile(next) {
        file = next
        error = ""
        paint()
      },
      onLink(value) {
        const next = normalizePublicationLink(value)
        const field = document.getElementById("publication-link")
        const focused = field instanceof HTMLInputElement && document.activeElement === field
        if (next === link) return
        link = next
        publication = null
        textStatus = ""
        hideResult = true
        pendingPaper = null
        stepLog = []
        status = ""
        error = ""
        document.getElementById("publication-preview")?.remove()
        document.getElementById("step-log")?.replaceChildren()
        const review = document.getElementById("review")
        if (review instanceof HTMLButtonElement && !file) review.disabled = true
        const statusEl = document.getElementById("status")
        if (statusEl) statusEl.textContent = ""
        if (!focused) return
        if (field instanceof HTMLInputElement && field.value !== next && /^(?:https?:\/\/){2,}/i.test(value)) {
          const caret = field.selectionStart ?? next.length
          field.value = next
          const at = Math.max(0, caret - (value.length - next.length))
          field.setSelectionRange(at, at)
        }
      },
      onLookup() {
        void lookup()
      },
      onDefend(on) {
        defend = on
        paint()
      },
      onRounds(rounds) {
        defenceRounds = Math.min(3, Math.max(1, rounds))
        paint()
      },
      onStop() {
        busy = false
        error = ""
        status = "Stopped. The chat tab stays open."
        stepLog = rememberStep("Stop", "idle")
        paint()
        void send({ type: "air-web-chat-cancel", requestId })
      },
      onReview() {
        void run()
      },
      onExport() {
        const blob = new Blob([exportBundle(reviews)], { type: "application/json" })
        const url = URL.createObjectURL(blob)
        const anchor = document.createElement("a")
        anchor.href = url
        anchor.download = "air-web-chat.json"
        anchor.click()
        URL.revokeObjectURL(url)
      },
      onToggle(id) {
        confirmThin = false
        if (selected.has(id)) selected.delete(id)
        else selected.add(id)
        paint()
      },
      onSend(id) {
        if (!armThinSend([id])) return
        void sendScores([id])
      },
      onSendSelected() {
        if (!armThinSend([...selected])) return
        void sendScores([...selected])
      },
    },
  )
}

async function readPaper(next: File): Promise<HeldPaper> {
  const filename = next.name || "paper.txt"
  if (/\.pdf$/i.test(filename) || next.type === "application/pdf") {
    return readPdfBytes(filename, await next.arrayBuffer())
  }
  if (!/\.(txt|md|markdown|text)$/i.test(filename) && next.type && !next.type.startsWith("text/")) {
    throw new Error("Choose a PDF or a text file.")
  }
  return { filename, text: await next.text() }
}

function send(message: Record<string, unknown>): Promise<{ ok?: boolean; message?: string }> {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ source: PAGE_SOURCE, version: PROTOCOL_VERSION, ...message }, (response) => {
      const failed = chrome.runtime.lastError?.message
      if (failed) resolve({ ok: false, message: "The extension did not answer. Reload it from chrome://extensions." })
      else resolve((response as { ok?: boolean; message?: string }) ?? { ok: false, message: "The extension did not answer." })
    })
  })
}

async function lookup(): Promise<void> {
  if (!link.trim() || busy) return
  busy = true
  hideResult = true
  textStatus = ""
  pendingPaper = null
  error = ""
  status = "Looking up that publication…"
  paint()
  try {
    publication = await resolvePublication(link.trim(), (url, init) => fetch(url, init))
    status = "Reading the full text…"
    paint()
    const paper = await paperFromPublication(publication)
    pendingPaper = paper
    const recordId = publication.source ? paperTextRecordId(publication.source) : ""
    const page = recordId
      ? await choosePaperTextPage(recordId, async (url) => {
          const response = await fetch(url)
          return { status: response.status, body: await response.text() }
        })
      : null
    const pageLine = page ? fullTextPanelLine(page.body) : ""
    if (paper.text.length === 0) throw new Error(paper.note || "The PDF produced no text.")
    // pdfBodyChars is the PDF section only. copiedFileChars also counts Markdown and TeX the service copied.
    const serverChars = page ? copiedFileChars(page.body) || pdfBodyChars(page.body) || page.body.length : 0
    const assessed = assessLookedUpPaper({
      text: paper.text,
      coverage: paper.coverage,
      paperTextChars: serverChars || undefined,
      abstractLanding: paper.filename === "abstract.txt",
      failure: paper.note,
    })
    const localLine = assessed.refuse
      ? assessed.message
      : `Full text included (${paper.text.length.toLocaleString("en-US")} chars${/\.pdf$/i.test(paper.filename) ? " from PDF" : ""})`
    const warning = page ? serverShorterWarning(serverChars, paper.text.length) : ""
    textStatus = assessed.refuse ? assessed.message : [pageLine || localLine, warning].filter(Boolean).join(" ")
    status = assessed.refuse ? assessed.message : "Check the title, authors, and full-text line, then click Review my paper."
    error = assessed.refuse ? assessed.message : ""
  } catch (caught) {
    publication = null
    error = caught instanceof Error ? caught.message : "That link could not be read."
    status = ""
  } finally {
    busy = false
    paint()
  }
}

function surnameOf(author: string): string {
  const trimmed = author.trim()
  if (trimmed.includes(",")) return trimmed.split(",")[0]?.trim() ?? trimmed
  return trimmed.split(/\s+/).pop() ?? trimmed
}

function acceptedText(text: string, preview: PublicationPreview): { filename: string; text: string; note?: string } | null {
  if (shouldUseFetchedText(text, preview.title, surnameOf(preview.authors[0] ?? ""))) {
    return { filename: preview.xmlUrl ? "article.txt" : preview.filename || "paper.pdf", text, note: preview.note }
  }
  return null
}

function pdfBytes(bytes: ArrayBuffer): boolean {
  const head = new Uint8Array(bytes.slice(0, 5))
  return head.length >= 4 && head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46
}

function fetchFailure(status: number, contentType: string, problem: string): string {
  const type = contentType.trim() || "unknown"
  return `${problem} (HTTP ${status}, content-type ${type}).`
}

async function readPublicationFile(url: string): Promise<PaperRead> {
  try {
    const response = await fetch(url)
    const contentType = response.headers.get("content-type") ?? ""
    if (!response.ok) return { ok: false, bytes: new Uint8Array(), status: response.status, contentType }
    return { ok: true, bytes: new Uint8Array(await response.arrayBuffer()), status: response.status, contentType }
  } catch (caught) {
    const message = caught instanceof Error ? caught.message : "The download failed."
    return { ok: false, bytes: new Uint8Array(), error: message }
  }
}

async function paperFromPublication(preview: PublicationPreview): Promise<HeldPaper> {
  if (preview.source) {
    let coverage: Omit<PaperCoverage, "text"> | undefined
    const gathered = await documentsForPaper(
      preview.source,
      readPublicationFile,
      async (bytes) => {
        const extracted = await extractPdfText(bytes, undefined, WEB_CHAT_PDF_PAGES)
        if (extracted.text.trim()) coverage = coverageFromExtract(extracted)
        return extracted
      },
    )
    const text = gathered.documents.map((document) => document.text.trim()).filter(Boolean).join("\n\n")
    if (text.trim()) {
      const pdf = gathered.documents.find((document) => /\.pdf$/i.test(document.filename))
      return { filename: pdf?.filename || gathered.documents[0]?.filename || "paper.pdf", text, ...(coverage ? { coverage } : {}), ...(gathered.unavailable ? { note: gathered.unavailable } : {}) }
    }
    throw new Error(gathered.unavailable || FULL_TEXT_MISSING)
  }
  if (preview.xmlUrl) {
    const response = await fetch(preview.xmlUrl)
    if (response.ok) {
      const accepted = acceptedText(textFromArticleXml(await response.text()), preview)
      if (accepted?.text.trim()) return accepted
    }
  }
  const urls = preview.pdfUrls?.length ? preview.pdfUrls : preview.pdfUrl ? [preview.pdfUrl] : []
  if (!urls.length) throw new Error(preview.note || FULL_TEXT_MISSING)
  let last = FULL_TEXT_MISSING
  for (const url of urls) {
    let status = 0
    let contentType = ""
    try {
      const response = await fetch(url)
      status = response.status
      contentType = response.headers.get("content-type") ?? ""
      if (!response.ok) {
        last = `${fetchFailure(status, contentType, `The full text at ${url} returned`)} ${FULL_TEXT_MISSING}`
        continue
      }
      const bytes = await response.arrayBuffer()
      if (!pdfBytes(bytes)) {
        last = `${fetchFailure(status, contentType, "The download was not a PDF")} ${FULL_TEXT_MISSING}`
        continue
      }
      const extracted = await readPdfBytes(preview.filename || "paper.pdf", bytes)
      if (!extracted.text.trim()) {
        last = fetchFailure(status, contentType, "The PDF had no extractable text")
        continue
      }
      const accepted = acceptedText(extracted.text, preview)
      if (!accepted?.text.trim()) {
        last = FETCHED_TEXT_MISMATCH
        continue
      }
      const judged = assessLookedUpPaper({ text: accepted.text, coverage: extracted.coverage })
      if (judged.refuse) {
        last = judged.message
        continue
      }
      return { ...accepted, coverage: extracted.coverage, note: [extracted.note, accepted.note].filter(Boolean).join(" ") || undefined }
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "The download failed."
      if (/failed to fetch/i.test(message)) last = `The publisher download failed (Failed to fetch). ${FULL_TEXT_MISSING}`
      else if (status) last = fetchFailure(status, contentType, `The PDF could not be read: ${message}`)
      else last = message
    }
  }
  throw new Error(last)
}

function coverageFromExtract(extracted: { sourcePages: number; pagesRead: number; pagesWithText: number; lastPageReached: boolean }): Omit<PaperCoverage, "text"> {
  return {
    sourcePages: extracted.sourcePages,
    pagesRead: extracted.pagesRead,
    pagesWithText: extracted.pagesWithText,
    lastPageReached: extracted.lastPageReached,
  }
}

async function readPdfBytes(filename: string, bytes: ArrayBuffer): Promise<HeldPaper> {
  const extracted = await extractPdfText(new Uint8Array(bytes), undefined, WEB_CHAT_PDF_PAGES)
  return {
    filename,
    text: extracted.text,
    coverage: coverageFromExtract(extracted),
    note: extracted.truncated ? "The PDF was longer than the copy AIR keeps." : undefined,
  }
}

async function run(): Promise<void> {
  if (busy) return
  if (!file && !publication) return
  const provider = webChatProvider(providerId)
  if (!provider) return
  busy = true
  error = ""
  stepLog = []
  status = "Reading the paper…"
  stepLog = rememberStep("Review", "reading")
  paint()
  try {
    const paper = file ? await readPaper(file) : pendingPaper?.text ? pendingPaper : await paperFromPublication(publication as PublicationPreview)
    if (!paper.text.trim()) {
      throw new Error(paper.note || "That file has no text to review. A scanned PDF needs a text file instead.")
    }
    if (paper.text.length === 0) throw new Error(paper.note || "The PDF produced no text.")
    const assessed = assessLookedUpPaper({
      text: paper.text,
      coverage: paper.coverage,
      abstractLanding: paper.filename === "abstract.txt",
      failure: paper.note,
    })
    if (assessed.refuse) throw new Error(assessed.message)
    if (textStatus.startsWith(THIN_BODY_MESSAGE) || textStatus.startsWith(INCOMPLETE_TEXT_MESSAGE)) throw new Error(textStatus)
    pendingPaper = paper
    requestId = uid("web")
    const packet = packetForLocalPaper({
      requestId,
      providerId,
      criteria: officialCriteria,
      criterionProfile: profileId,
      filename: paper.filename,
      text: paper.text,
      source: publication?.source ?? (publication ? { ...localPaperRecord(paper.filename), doi: publication.doi || "local-file", title: publication.title, creators: publication.authors.map((name) => ({ name })), htmlUrl: publication.url, description: publication.abstractText || "" } : null),
      localExtractChars: paper.text.length,
    })
    status = paper.note ? `${paper.note} Opening ${provider.label}. Stay on that tab.` : `Opening ${provider.label}. Stay on that tab.`
    paint()
    const started = await send({ type: "air-web-chat-request", requestId, packet, defenceRounds: defend ? defenceRounds : 0 })
    if (started.ok === false) throw new Error(started.message || "The review did not start.")
  } catch (caught) {
    busy = false
    status = ""
    error = caught instanceof Error ? caught.message : "The review did not start."
    paint()
  }
}

chrome.runtime.onMessage.addListener((message: { source?: string; type?: string; requestId?: string; text?: string; message?: string; step?: string; status?: string; detail?: string; defendedText?: string | null; transcript?: { round: number; kind: string; text: string }[]; stopped?: boolean; chatModel?: string; notice?: string; textSha256?: string; textChars?: number; textExtracted?: number; textParts?: number; textPartsAcked?: number; abstractOnly?: boolean }) => {
  if (!message || message.source !== EXTENSION_SOURCE || message.requestId !== requestId) return
  if (message.type === "air-web-chat-progress" && message.message) {
    if (!busy) return
    stepLog = rememberStep(message.step || "Review", message.status || "update", message.detail || "")
    status = message.message
    if (!patchReviewProgress(root as HTMLElement, status, stepLog)) paint()
    return
  }
  if (message.type === "air-web-chat-error") {
    busy = false
    const stopped = typeof message.message === "string" && message.message.startsWith("Stopped.")
    if (stopped) {
      error = ""
      status = message.message || "Stopped. The chat tab stays open."
      stepLog = rememberStep("Stop", "idle")
    } else {
      status = ""
      error = message.message || "The chat did not finish."
    }
    paint()
    return
  }
  if (message.type === "air-web-chat-result") {
    void finish(message.text ?? "", message.defendedText ?? null, message.transcript ?? [], Boolean(message.stopped), message.chatModel, message.notice, message)
  }
})

async function finish(raw: string, defendedRaw: string | null, transcript: { round: number; kind: string; text: string }[], stopped: boolean, chatModel?: string, notice?: string, receipt?: { textSha256?: string; textChars?: number; textExtracted?: number; textParts?: number; textPartsAcked?: number; abstractOnly?: boolean }): Promise<void> {
  const criteria = readingCriteria(officialCriteria, profileId, false)
  const accepted = acceptWebChatResult(raw, criteria)
  if (!accepted.ok) {
    busy = false
    status = ""
    error = `The chat replied, but it was not a score AIR can keep. ${accepted.errors.slice(0, 2).join(" ")}`
    paint()
    return
  }
  const defended = defendedRaw ? defendedFromReply(defendedRaw, criteria) : null
  const stored = await storedLocalReview({
    providerId,
    criteria: officialCriteria,
    filename: pendingPaper?.filename || file?.name || publication?.filename || "paper",
    report: accepted.report,
    criterionProfile: profileId,
    publication: publication
      ? { title: publication.title, doi: publication.doi, url: publication.url, authors: publication.authors }
      : undefined,
    text: pendingPaper?.text,
  })
  stored.defenceTranscript = transcript
  const analysis = analysisToStore(raw, accepted.report.summary)
  if (analysis) stored.analysis = analysis
  if (receipt?.textSha256) stored.textSha256 = receipt.textSha256
  if (typeof receipt?.textChars === "number") stored.textChars = receipt.textChars
  if (typeof receipt?.textExtracted === "number") stored.textExtracted = receipt.textExtracted
  if (typeof receipt?.textParts === "number") stored.textParts = receipt.textParts
  if (typeof receipt?.textPartsAcked === "number") stored.textPartsAcked = receipt.textPartsAcked
  if (receipt?.abstractOnly || (notice ?? "").startsWith("Abstract only")) stored.abstractOnly = true
  const defenceAnalysis = defendedRaw ? reviewAnalysis(defendedRaw).slice(0, 12_000) : ""
  if (defenceAnalysis) stored.defenceAnalysis = defenceAnalysis
  if (defended?.ok) {
    stored.defended = defended.defended
    if (defended.partial) stored.defenceNote = "The after-defence reply named an overall score without a full score sheet. That number is shown."
  }
  const provider = webChatProvider(providerId)
  stored.modelId = webChatModelId(provider?.modelLabel ?? providerId, chatModel)
  const failure = notice?.includes("Defence step failed:") ? notice.slice(notice.indexOf("Defence step failed:")) : ""
  if (thinExtract(pendingPaper?.text || "") || (notice || "").includes(THIN_EXTRACT_WARNING) || (pendingPaper?.note || "").includes(THIN_EXTRACT_WARNING)) {
    stored.thinExtract = true
    notice = [notice, THIN_EXTRACT_WARNING].filter(Boolean).join(" ")
  }
  if (notice?.trim()) stored.sourceNote = notice.trim()
  hideResult = false
  reviews = appendResult(reviews, stored)
  await storageSet(RESULT_STORAGE_KEY, reviews)
  const rounds = defenceRoundCounts(transcript)
  const summaryLine = runSummary({
    completed: rounds.completed,
    requested: rounds.requested,
    blind: resultCard(stored).overall,
    after: defended?.ok ? defended.defended.overallScore : null,
  })
  stepLog = rememberStep("Summary", "score", summaryLine)
  busy = false
  status = failure
    ? failure
    : stopped
      ? "Stopped. The blind score is kept. The chat tab stays open."
      : summaryLine
  error = ""
  paint()
}

function armThinSend(ids: string[]): boolean {
  const thin = reviews.some((review) => ids.includes(review.id) && review.thinExtract)
  if (!thin || confirmThin) {
    confirmThin = false
    return true
  }
  confirmThin = true
  status = `${THIN_EXTRACT_WARNING} Press Send selected again to send anyway.`
  paint()
  return false
}

async function sendScores(ids: string[]): Promise<void> {
  try {
    const chosen = reviews.filter((review) => ids.includes(review.id) && !sendState[review.id])
    if (chosen.length === 0) {
      error = ids.length === 0
        ? "Nothing was sent. Choose a saved score first."
        : "Nothing was sent. That score is not in the list, or it was already sent."
      status = ""
      paint()
      return
    }
    for (const review of chosen) {
      sendState[review.id] = "sending"
      delete sendNotes[review.id]
    }
    busy = true
    error = ""
    status = "Sending…"
    paint()
    const notes: string[] = []
    const failures: string[] = []
    for (const review of chosen) {
      const built = submissionFromReview(review, review.modelId)
      if (!built.ok) {
        delete sendState[review.id]
        sendNotes[review.id] = built.error
        failures.push(built.error)
        continue
      }
      try {
        const response = await postWebChatSubmission(built.submission)
        if (response.status === 0 || response.status === 404 || response.status === 405) {
          delete sendState[review.id]
          const message = response.error || "The leaderboard is not accepting web-chat scores yet. The submission service still has to be deployed. Your score stays on this browser."
          sendNotes[review.id] = message
          failures.push(message)
          break
        }
        if (!response.ok) {
          delete sendState[review.id]
          const message = response.error || `The board returned ${response.status}. Nothing was saved.`
          sendNotes[review.id] = message
          failures.push(message)
        } else if (response.duplicate) {
          sendState[review.id] = "duplicate"
          publishedKeys[publishedResultKey(review)] = "duplicate"
          const message = [alreadyOnBoardMessage(review.title, response.existingScore ?? null, response.existingAt ?? null), globalGoalsSendNote(built.submission.scores)].filter(Boolean).join(" · ")
          sendNotes[review.id] = message
          notes.push(message)
        } else {
          sendState[review.id] = "published"
          publishedKeys[publishedResultKey(review)] = "published"
          const message = [publishedStatus(review.title, built.submission, false), globalGoalsSendNote(built.submission.scores)].filter(Boolean).join(" · ")
          sendNotes[review.id] = message
          notes.push(message)
        }
      } catch (caught) {
        delete sendState[review.id]
        const message = caught instanceof Error ? caught.message : "The browser could not reach the leaderboard. Your score stays on this browser."
        sendNotes[review.id] = message
        failures.push(message)
        break
      }
    }
    busy = false
    status = notes.join(" ")
    error = failures.join(" ")
    if (notes.length > 0) await storageSet(PUBLISHED_STORAGE_KEY, publishedKeys)
    paint()
  } catch (caught) {
    busy = false
    for (const id of ids) {
      if (sendState[id] === "sending") delete sendState[id]
    }
    error = caught instanceof Error ? caught.message : "The score was not sent."
    status = ""
    paint()
  }
}

function restoreSaved(): Promise<void> {
  return storageGet(ONBOARD_STORAGE_KEY).then((seen) => {
    showOnboarding = seen !== true
    return storageGet(PUBLISHED_STORAGE_KEY)
  }).then((savedKeys) => {
    publishedKeys = savedKeys && typeof savedKeys === "object" && !Array.isArray(savedKeys) ? savedKeys as Record<string, "published" | "duplicate"> : {}
    return storageGet(RESULT_STORAGE_KEY)
  }).then((saved) => {
    reviews = Array.isArray(saved) ? (saved as StoredReview[]) : []
    paint()
  })
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void restoreSaved()
})

void restoreSaved()
