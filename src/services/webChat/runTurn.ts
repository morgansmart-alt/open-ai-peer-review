import type { ProviderAdapter } from "../../../extension/adapters/index.ts"
import { planDelivery, sourceBanner, type DeliveryStep } from "./deliver.ts"
import { sha256Hex } from "../hash.ts"
import { assessCoverage, deliveryComplete, deliveryLine, INCOMPLETE_TEXT_MESSAGE, serverShorterWarning, THIN_BODY_MESSAGE, verifiedPaperChars } from "./paperBody.ts"
import { FETCHED_TEXT_MISMATCH, shouldUseFetchedText } from "./publication.ts"
import { ackTokenInPrompt, GROK_X_MESSAGE_CHARS, messagePartSize, PART_REPLY_TIMEOUT_MS, paperDeliveryPlan, partIndexFromPrompt, replyAcksPart, type PaperDelivery } from "./paperFit.ts"
import {
  choosePaperTextPage,
  couldNotReadPaper,
  fullTextPanelLine,
  isAbstractOnlyPage,
  linkReadingPrompt,
  paperForReviewer,
  recordIdFromPaperTextUrl,
  TEXT_PAGE_NOTE,
  textPageHasPaper,
  textPageUntrusted,
  withFullTextUnavailable,
} from "./paperText.ts"
import {
  assistantMessages,
  assistantSnapshot,
  attachTextFiles,
  attachmentReady,
  ATTACHMENT_SELECTORS,
  ackReply,
  describeButtons,
  describeCandidates,
  describeMessages,
  findComposer,
  findSubmit,
  pointerClick,
  pressEnterSequence,
  queryFirst,
  requestSubmitButton,
  addedText,
  chooseReplyBlock,
  confirmComposerText,
  clearComposer,
  confirmedInsert,
  foldComposerText,
  liveTurnText,
  freshPartAck,
  grokXAssistantGroups,
  messageBlocks,
  replyAfter,
  reasoningActive,
  isPartAck,
  reviewJsonBlock,
  sendLanded,
  stopControlActive,
  visibleReplyText,
  composerText,
} from "./dom.ts"
import type { WebChatPacket } from "./protocol.ts"

export interface TurnHooks {
  sleep(ms: number): Promise<void>
  aborted(): boolean
  onProgress?(message: string, meta?: { step: string; status: string; detail?: string }): void
  /** The message box has been read back. `actual` is what it holds. */
  onVerified?(info: { label: string; actual: string; pending: string; chunk: string }): void
  pollMs?: number
  stableMs?: number
  stepTimeoutMs?: number
  /** How long to wait for a file chip before giving up. */
  attachmentTimeoutMs?: number
  /** After this long, an enabled Send button counts as the file being ready. */
  attachmentChipMs?: number
  /** How long to wait for the message box to appear. */
  composerTimeoutMs?: number
  /** How long Send may stay enabled before the click is reported as a miss. */
  replyStartTimeoutMs?: number
  /** How long to wait for an enabled submit button to appear. */
  submitReadyMs?: number
  /** How long to wait for the submit button to stay enabled before the first attempt. */
  submitStableMs?: number
  /** How long to wait after a send attempt before trying the other method. */
  sendVerifyMs?: number
  /** How long an empty reply may last before a clear error and a re-poll. */
  replySilentMs?: number
  /** How long a reply may sit unchanged under a leftover Thinking label before AIR stops. */
  stuckThinkingMs?: number
  /** Probe the public text page. Absent means a normal fetch. */
  loadTextPage?(url: string): Promise<{ status: number; body: string; total?: number }>
  /** Bring the chat tab forward so a background tab does not freeze the reply wait. */
  keepAwake?(): Promise<void> | void
}

export interface TextReceipt {
  textSha256: string
  textChars: number
  textExtracted: number
  textParts: number
  textPartsAcked: number
  abstractOnly: boolean
}

export type TurnResult =
  | ({ ok: true; text: string; steps: number; route: "link" | "paste"; notice?: string } & Partial<TextReceipt>)
  | { ok: false; code: string; message: string }

class TurnError extends Error {
  code: string
  constructor(code: string, message: string) {
    super(message)
    this.code = code
    this.name = "TurnError"
  }
}

function signedOut(provider: ProviderAdapter): string {
  return `${provider.label} is showing a sign-in page. Sign in on this tab, then click Run again in AIR. AIR does not see your password.`
}

function selectorMiss(provider: ProviderAdapter, diagnostic: string): string {
  const detail = diagnostic && diagnostic !== "none" ? ` Candidates: ${diagnostic}.` : " Candidates: none."
  return `AIR could not find the message box on ${provider.label}. The page may still be loading, or the site changed its layout. Reload the tab and run again.${detail} The selectors for this site are in extension/adapters/${provider.id}.ts.`
}

async function waitForComposer(doc: Document, provider: ProviderAdapter, hooks: TurnHooks): Promise<Element | null> {
  const timeoutMs = hooks.composerTimeoutMs ?? 20_000
  const pollMs = hooks.pollMs ?? 200
  const start = Date.now()
  let found = findComposer(doc, provider.selectors.composer)
  while (!found && Date.now() - start <= timeoutMs) {
    if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.")
    await hooks.sleep(pollMs)
    found = findComposer(doc, provider.selectors.composer)
  }
  return found
}

function stepDiagnostic(doc: Document): string {
  return `${describeButtons(doc)} ${describeCandidates(doc)}`
}

export type ReplyExpect = "json" | "text"

/** A thinking reply can run for many minutes. One step waits this long. */
export const REPLY_TIMEOUT_MS = 10 * 60 * 1000
/** The reply must sit still this long before it is read. A finished score is not blocked by a leftover Thinking label. */
export const REPLY_STABLE_MS = 20_000
/** After the reply text stops changing, a Thinking label that never clears ends the wait. */
export const STUCK_THINKING_MS = 90_000

export function stuckThinkingMessage(label: string, provider: string): string {
  return `Reply step (${label}) on ${provider} timed out. The reply stopped changing, but a Thinking indicator was still showing. Press Stop, then run the review again.`
}

function oneMessageLimit(provider: ProviderAdapter): number {
  return provider.id === "grok-x" ? Math.min(provider.pasteLimit, GROK_X_MESSAGE_CHARS) : provider.pasteLimit
}

function stepsFromPlan(plan: PaperDelivery, banner = ""): DeliveryStep[] {
  return plan.texts.map((text, index, all) => ({
    kind: "paste" as const,
    text: banner.trim() && !text.includes("This version:") ? `${banner}\n\n${text}` : text,
    files: [],
    index: index + 1,
    total: all.length,
    final: index === all.length - 1,
    link: index === all.length - 1,
  }))
}

/** A reply is ready only after the text has been still for the full gate and the stop control is gone. */
export function replySettled(quietMs: number, stableMs: number, streaming: boolean, hasReply: boolean): boolean {
  return hasReply && !streaming && quietMs >= stableMs
}

function note(hooks: TurnHooks, step: string, status: string, detail: string, diagnostic = ""): void {
  hooks.onProgress?.(detail, { step, status, ...(diagnostic ? { detail: diagnostic } : {}) })
}

function replyDiagnostic(candidate: string, length: number, lastChange: number | null, stableFor = 0, stableMs = 5_000, streaming = false): string {
  const when = lastChange === null ? "none" : `${Math.max(0, Math.round((Date.now() - lastChange) / 1000))}s ago`
  const unchanged = Math.max(0, Math.round(stableFor / 1000))
  const need = Math.max(1, Math.round(stableMs / 1000))
  return `candidate ${candidate || "none"}, ${length} characters, last change ${when}, unchanged ${unchanged}s of ${need}s, stop control ${streaming ? "showing" : "gone"}`
}

function preferredReply(fromSelector: string, selectorName: string, fromRegion: { text: string; candidate: string }, expect: ReplyExpect): { text: string; candidate: string } {
  if (expect === "json") {
    if (reviewJsonBlock(fromRegion.text)) return fromRegion
    if (reviewJsonBlock(fromSelector)) return { text: fromSelector, candidate: selectorName }
    return { text: "", candidate: fromRegion.candidate || selectorName }
  }
  if (fromRegion.text.length >= fromSelector.length && fromRegion.text) return fromRegion
  if (fromSelector) return { text: fromSelector, candidate: selectorName }
  return fromRegion
}

function regionReply(doc: Document, composer: Element, beforeRegion: string, sentPrompt: string, expect: ReplyExpect): { text: string; candidate: string } {
  const block = chooseReplyBlock(messageBlocks(doc, composer), beforeRegion, sentPrompt, expect)
  if (block) return { text: block, candidate: "message-block" }
  const added = addedText(beforeRegion, visibleReplyText(doc, composer))
  if (!added || chooseReplyBlock([added], beforeRegion, sentPrompt, expect) === "") return { text: "", candidate: "" }
  return { text: added, candidate: "conversation-region" }
}

async function focusComposer(el: Element, hooks: TurnHooks): Promise<boolean> {
  const html = el as HTMLElement
  const start = Date.now()
  while (Date.now() - start <= 1_000) {
    if (typeof html.focus === "function") html.focus()
    const active = el.ownerDocument?.activeElement
    if (active === el || (active != null && el.contains(active))) return true
    await hooks.sleep(Math.min(hooks.pollMs ?? 50, 50))
  }
  return false
}

function replyTimeoutReason(reply: string, expect: ReplyExpect): string {
  if (!reply) return "no reply seen"
  if (expect === "json" && !reviewJsonBlock(reply)) return "reply seen, JSON not parsed"
  return "reply seen"
}

async function waitForReply(
  doc: Document,
  provider: ProviderAdapter,
  beforeMessages: string[],
  hooks: TurnHooks,
  composer: Element,
  label = "review",
  expect: ReplyExpect = "json",
  attempt = 1,
  beforeRegion = "",
  sentPrompt = "",
  beforeLive = "",
  beforeGroupCount = 0,
): Promise<string> {
  note(hooks, label, "waiting", `Waiting for the reply: ${label}.`)
  await hooks.keepAwake?.()
  const pollMs = hooks.pollMs ?? 400
  const stableMs = hooks.stableMs ?? REPLY_STABLE_MS
  const timeoutMs = hooks.stepTimeoutMs ?? REPLY_TIMEOUT_MS
  const silentMs = hooks.replySilentMs ?? REPLY_TIMEOUT_MS
  const startLimit = hooks.replyStartTimeoutMs ?? 20_000
  const stuckMs = hooks.stuckThinkingMs ?? STUCK_THINKING_MS
  const start = Date.now()
  let lastReply = ""
  let lastAck = ""
  let ackStable = 0
  let started = false
  let lastChange: number | null = null
  let lastLog = 0
  let selector = ""
  let partAckFor = 0
  while (Date.now() - start < timeoutMs) {
    if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.")
    const live = liveTurnText(doc, provider.id, composer)
    const groups = provider.id === "grok-x" ? grokXAssistantGroups(doc, composer) : []
    const newest = groups[groups.length - 1] ?? ""
    const grew = groups.length > beforeGroupCount
    const liveFresh = live.text && live.text !== beforeLive ? live.text : ""
    const ackToken = ackTokenInPrompt(sentPrompt)
    const part = ackToken ? partIndexFromPrompt(sentPrompt) : null
    const haystack = newest || liveFresh
    const acksThisPart = (text: string) => Boolean(part && ackToken && replyAcksPart(text, part.index, part.total, ackToken))
    const tokenSeen = acksThisPart(haystack) && (grew || !acksThisPart(beforeLive))
    const partAckText = ackToken
      ? (tokenSeen ? haystack : "")
      : sentPrompt.includes("Reply only: OK")
        ? (grew && isPartAck(newest) ? newest : freshPartAck(beforeLive, live.text) || freshPartAck(beforeLive, newest))
        : ""
    const snapshot = assistantSnapshot(doc, provider.selectors.assistant, composer)
    const fromSelector = replyAfter(beforeMessages, snapshot.texts)
    const fromRegion = regionReply(doc, composer, beforeRegion, sentPrompt, expect)
    const liveKnown = provider.id === "grok" || provider.id === "grok-x"
    const holdForNewTurn = liveKnown && beforeLive.length > 0 && !liveFresh
    const picked = liveFresh
      ? { text: liveFresh, candidate: live.candidate }
      : holdForNewTurn
        ? { text: "", candidate: live.candidate || "assistant-message" }
        : preferredReply(fromSelector, snapshot.selector, fromRegion, expect)
    const reply = picked.text
    selector = picked.candidate
    const json = reviewJsonBlock(reply)
    const ack = ackReply(doc, composer)
    const stopping = stopControlActive(doc, provider.selectors.stop)
    const thinking = reasoningActive(doc)
    const streaming = stopping || thinking
    const sendReady = Boolean(findSubmit(doc, provider.selectors.submit, composer))
    if (reply || ack) started = true
    const changed = reply !== lastReply
    if (changed) lastReply = reply
    if (changed || lastChange === null) lastChange = Date.now()
    const quietFor = Date.now() - lastChange
    const diagnostic = `${replyDiagnostic(selector, reply.length, changed ? Date.now() : lastChange, quietFor, stableMs, stopping)}${thinking ? ", thinking" : ""}`
    if (changed || Date.now() - lastLog >= 3_000) {
      note(hooks, label, reply ? "reading" : "waiting", `Waiting for the reply: ${label}.`, diagnostic)
      lastLog = Date.now()
    }
    const partAck = expect === "text" && Boolean(partAckText)
    if (partAck) {
      partAckFor += pollMs
      if (partAckFor >= 3_000) return partAckText
    } else partAckFor = 0
    if (expect === "text" && ack && !reply && !streaming) {
      if (ack === lastAck && ackStable >= stableMs) return ack
      if (ack !== lastAck) {
        lastAck = ack
        ackStable = 0
      } else ackStable += pollMs
    } else if (!ack) {
      lastAck = ""
      ackStable = 0
    }
    if (!started && !streaming && Date.now() - start >= startLimit) {
      if (sendReady) {
        throw new TurnError(
          "send-timeout",
          `Send step on ${provider.label} did not start a reply. The Send button was still enabled. ${diagnostic}. ${stepDiagnostic(doc)}`,
        )
      }
    }
    const jsonReady = expect === "json" && Boolean(reviewJsonBlock(reply)) && !changed && quietFor >= stableMs
    if (jsonReady) return reply
    if (thinking && reply && !changed && quietFor >= stuckMs && !reviewJsonBlock(reply)) {
      throw new TurnError("timeout", stuckThinkingMessage(label, provider.label))
    }
    const settled = replySettled(quietFor, stableMs, streaming, Boolean(reply) && !changed)
    if (settled) {
      if (expect === "text") return reply
      if (liveFresh.trim()) return liveFresh
      return json || reply
    }
    if (!reply && !streaming && Date.now() - start >= silentMs) {
      const empty = replyDiagnostic(selector, 0, null, 0, stableMs, streaming)
      if (attempt < 2) {
        note(hooks, label, "waiting", `Still waiting for a stable reply: ${label}. ${empty}`, empty)
        await hooks.keepAwake?.()
        return waitForReply(doc, provider, beforeMessages, hooks, composer, label, expect, attempt + 1, beforeRegion, sentPrompt, beforeLive, beforeGroupCount)
      }
      throw new TurnError("timeout", partTimeoutMessage(label, provider.label, sentPrompt, empty))
    }
    await hooks.sleep(pollMs)
  }
  const snapshot = assistantSnapshot(doc, provider.selectors.assistant, composer)
  const fromSelector = replyAfter(beforeMessages, snapshot.texts)
  const fromRegion = regionReply(doc, composer, beforeRegion, sentPrompt, expect)
  const picked = preferredReply(fromSelector, snapshot.selector, fromRegion, expect)
  const reply = picked.text
  const seen = fromSelector || fromRegion.text || reply
  const diagnostic = replyDiagnostic(picked.candidate || (fromSelector ? snapshot.selector : ""), reply.length || seen.length, lastChange)
  if (expect === "json" && reviewJsonBlock(seen)) return seen
  if (reasoningActive(doc) && seen) throw new TurnError("timeout", stuckThinkingMessage(label, provider.label))
  if (attempt < 2) {
    note(hooks, label, "waiting", `Still waiting for a stable reply: ${label}. ${diagnostic}`, diagnostic)
    await hooks.keepAwake?.()
    return waitForReply(doc, provider, beforeMessages, hooks, composer, label, expect, attempt + 1, beforeRegion, sentPrompt, beforeLive, beforeGroupCount)
  }
  throw new TurnError("timeout", partTimeoutMessage(label, provider.label, sentPrompt, `${diagnostic}. ${replyTimeoutReason(seen, expect)}`))
}

function partTimeoutMessage(label: string, provider: string, sentPrompt: string, detail: string): string {
  if (ackTokenInPrompt(sentPrompt) || sentPrompt.includes("Reply only: OK")) {
    return `No new OK was seen for ${label} on ${provider}. ${detail}. Press Stop, then run the review again if a second send already failed.`
  }
  return `Reply step (${label}) on ${provider} timed out. ${detail}.`
}

async function waitForEnabledSubmit(doc: Document, provider: ProviderAdapter, composer: Element, hooks: TurnHooks): Promise<Element | null> {
  const timeoutMs = hooks.submitReadyMs ?? 5_000
  const stableMs = hooks.submitStableMs ?? 300
  const pollMs = hooks.pollMs ?? 200
  const start = Date.now()
  let last: Element | null = null
  let stableFor = 0
  while (Date.now() - start <= timeoutMs) {
    if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.")
    const button = findSubmit(doc, provider.selectors.submit, composer)
    if (button && button === last && stableFor >= stableMs) return button
    if (button && button === last) stableFor += pollMs
    else {
      last = button
      stableFor = button ? pollMs : 0
    }
    if (button && stableMs <= 0) return button
    await hooks.sleep(pollMs)
  }
  return last
}

async function verifySend(doc: Document, composer: Element, beforeAssistant: string, previousComposer: string, hooks: TurnHooks): Promise<boolean> {
  const timeoutMs = hooks.sendVerifyMs ?? 3_000
  const pollMs = hooks.pollMs ?? 200
  const start = Date.now()
  while (Date.now() - start <= timeoutMs) {
    if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.")
    if (sendLanded(doc, composer, beforeAssistant, previousComposer)) return true
    await hooks.sleep(pollMs)
  }
  return sendLanded(doc, composer, beforeAssistant, previousComposer)
}

async function commitSend(doc: Document, provider: ProviderAdapter, composer: Element, beforeAssistant: string, hooks: TurnHooks): Promise<string> {
  const previousComposer = composerText(composer)
  const button = await waitForEnabledSubmit(doc, provider, composer, hooks)
  let primary = "none"
  if (button) {
    primary = requestSubmitButton(button) ? "requestSubmit" : "pointer"
    if (primary === "pointer") pointerClick(button)
    hooks.onProgress?.(`Send step on ${provider.label}. Tried ${primary}.`)
    if (await verifySend(doc, composer, beforeAssistant, previousComposer, hooks)) return primary
    if (sendLanded(doc, composer, beforeAssistant, previousComposer)) return primary
  }
  if (sendLanded(doc, composer, beforeAssistant, previousComposer)) return primary
  const entered = pressEnterSequence(composer)
  hooks.onProgress?.(`Send step on ${provider.label}. Tried Enter after ${primary} did not send.`)
  if (!entered) return primary
  if (await verifySend(doc, composer, beforeAssistant, previousComposer, hooks)) return "enter"
  const still = findSubmit(doc, provider.selectors.submit, composer)
  throw new TurnError(
    "send-timeout",
    `Send step on ${provider.label} did not start a reply. Tried ${primary}, then Enter. ${still ? "The Send button was still enabled." : "Send was not enabled."} ${stepDiagnostic(doc)} ${describeMessages(doc)}`,
  )
}

async function waitForAttachment(doc: Document, provider: ProviderAdapter, files: DeliveryStep["files"], hooks: TurnHooks): Promise<void> {
  const timeoutMs = hooks.attachmentTimeoutMs ?? 20_000
  const chipWindow = hooks.attachmentChipMs ?? 3_000
  const pollMs = hooks.pollMs ?? 200
  const selectors = provider.selectors.attachment?.length ? provider.selectors.attachment : ATTACHMENT_SELECTORS
  const start = Date.now()
  while (Date.now() - start <= timeoutMs) {
    if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.")
    if (attachmentReady(doc, files, selectors)) return
    if (Date.now() - start >= chipWindow) {
      const composer = findComposer(doc, provider.selectors.composer)
      const send = composer ? findSubmit(doc, provider.selectors.submit, composer) : null
      if (send) return
    }
    await hooks.sleep(pollMs)
  }
  throw new TurnError(
    "upload-timeout",
    `Attachment step on ${provider.label} timed out. The file chip never showed as ready, and Send was not enabled. ${stepDiagnostic(doc)}`,
  )
}

async function sendComposerText(
  doc: Document,
  provider: ProviderAdapter,
  composer: Element,
  text: string,
  hooks: TurnHooks,
  label: string,
  expect: ReplyExpect,
): Promise<string> {
  let pending = text
  let part = 1
  while (pending.length > 0) {
    const focused = await focusComposer(composer, hooks)
    note(hooks, label, focused ? "ready" : "waiting", focused ? `Composer focused. Inserting ${pending.length} characters.` : `Composer was not focused. Inserting ${pending.length} characters and re-reading the box.`)
    const placed = await confirmedInsert(async (attempt) => {
      if (attempt > 1) {
        clearComposer(composer)
        note(hooks, label, "waiting", `Insert attempt ${attempt} of 3 for ${label}.`)
        await hooks.sleep(300)
      }
      return confirmComposerText(composer, pending, { sleep: (ms) => hooks.sleep(ms), pollMs: Math.min(hooks.pollMs ?? 50, 50), timeoutMs: 2_000 })
    }, pending.length)
    if (!placed.ok) {
      clearComposer(composer)
      throw new TurnError("insert-miss", placed.message)
    }
    const verified = `Insert method ${placed.method}. Box holds ${placed.actual.length} raw, ${foldComposerText(placed.actual).length} normalised. Message has ${pending.length} raw, ${foldComposerText(pending).length} normalised.`
    note(hooks, label, "verified", verified, verified)
    hooks.onVerified?.({ label, actual: placed.actual, pending, chunk: placed.chunk })
    const chunk = placed.chunk
    const rest = pending.slice(chunk.length).trim()
    const beforeMessages = assistantMessages(doc, provider.selectors.assistant, composer)
    const beforeRegion = visibleReplyText(doc, composer)
    const beforeLive = liveTurnText(doc, provider.id, composer).text
    const beforeGroupCount = provider.id === "grok-x" ? grokXAssistantGroups(doc, composer).length : 0
    const beforeAssistant = beforeMessages[beforeMessages.length - 1] ?? ""
    note(hooks, label, "sending", `Sending ${label}${rest ? ` part ${part}` : ""} on ${provider.label}. ${chunk.length} characters verified in the message box.`)
    const method = await commitSend(doc, provider, composer, beforeAssistant, hooks)
    note(hooks, label, "sent", `Send step on ${provider.label}. Method that sent: ${method}.`)
    if (!rest) return waitForReply(doc, provider, beforeMessages, hooks, composer, label, expect, 1, beforeRegion, chunk, beforeLive, beforeGroupCount)
    part += 1
    pending = rest
    await waitForReply(doc, provider, beforeMessages, hooks, composer, `${label} part ${part - 1}`, "text", 1, beforeRegion, chunk, beforeLive, beforeGroupCount)
  }
  throw new TurnError("insert-miss", `The message for ${label} was empty.`)
}

async function sendStep(doc: Document, provider: ProviderAdapter, step: DeliveryStep, hooks: TurnHooks, label = "review", expect: ReplyExpect = "json"): Promise<string> {
  if (step.kind === "upload") {
    note(hooks, label, "sending", `Attachment step on ${provider.label}. Waiting for the file chip, or for Send to become enabled.`)
    const input = queryFirst(doc, provider.selectors.fileInput)
    const attached = input ? attachTextFiles(input, step.files) : false
    if (!attached) throw new TurnError("upload-miss", "file upload was not accepted")
    await waitForAttachment(doc, provider, step.files, hooks)
  }
  const composer = findComposer(doc, provider.selectors.composer)
  if (!composer) throw new TurnError("selector-miss", selectorMiss(provider, describeCandidates(doc)))
  return sendComposerText(doc, provider, composer, step.text, hooks, label, step.final ? expect : "text")
}

/** One more message in the chat that is already open. A defence reply completes on stable text. A score completes on JSON. */
export async function sendFollowUp(
  doc: Document,
  provider: ProviderAdapter,
  text: string,
  hooks: TurnHooks,
  label = "follow-up",
  expect: ReplyExpect = "json",
): Promise<string> {
  const step: DeliveryStep = { kind: "paste", text, files: [], index: 1, total: 1, final: true }
  return sendStep(doc, provider, step, hooks, label, expect)
}

async function loadedPage(
  url: string,
  load: (url: string) => Promise<{ status: number; body: string; total?: number }>,
): Promise<{ url: string; body: string; total: number; unavailable: boolean } | null> {
  try {
    const loaded = await load(url)
    if (!textPageHasPaper(loaded.status, loaded.body)) return null
    const line = fullTextPanelLine(loaded.body)
    return {
      url,
      body: loaded.body,
      total: loaded.total ?? loaded.body.length,
      unavailable: isAbstractOnlyPage(loaded.body) || line === "Full text unavailable" || line.startsWith(THIN_BODY_MESSAGE),
    }
  } catch {
    return null
  }
}

export async function runTurn(doc: Document, provider: ProviderAdapter, packet: WebChatPacket, hooks: TurnHooks): Promise<TurnResult> {
  try {
    const composer = await waitForComposer(doc, provider, hooks)
    if (!composer) {
      if (queryFirst(doc, provider.selectors.login)) return { ok: false, code: "signed-out", message: signedOut(provider) }
      return { ok: false, code: "selector-miss", message: selectorMiss(provider, describeCandidates(doc)) }
    }
    let providerForPlan = provider
    let activePacket = packet
    let notice: string | undefined
    let fullTextMissing = false
    let fetchedPaper = ""
    if (activePacket.textUrl) {
      const id = recordIdFromPaperTextUrl(activePacket.textUrl)
      const load = hooks.loadTextPage ?? ((url: string) => fetch(url).then(async (response) => ({ status: response.status, body: await response.text() })))
      const page = id ? await choosePaperTextPage(id, load) : await loadedPage(activePacket.textUrl, load)
      if (!page) {
        hooks.onProgress?.("The public text page is not available. Sending the paper in the chat instead.")
        const { textUrl: dropped, ...rest } = activePacket
        void dropped
        activePacket = rest
      } else {
        if (page.url !== activePacket.textUrl) {
          hooks.onProgress?.(
            page.url.includes("/functions/v1/paper-text")
              ? "Using the paper-text service so the review includes the PDF."
              : "The paper-text service is not available. Using the static text file.",
          )
        }
        activePacket = { ...activePacket, textUrl: page.url }
        fullTextMissing = page.unavailable
        const title = activePacket.paperTitle ?? ""
        const author = activePacket.paperAuthor ?? ""
        if (title && !shouldUseFetchedText(page.body, title, author)) {
          fullTextMissing = true
          fetchedPaper = ""
          notice = FETCHED_TEXT_MISMATCH
          const { textUrl: droppedUrl, ...withoutPage } = activePacket
          void droppedUrl
          activePacket = withoutPage
          hooks.onProgress?.(FETCHED_TEXT_MISMATCH)
        } else {
          fetchedPaper = page.body
        }
      }
    }
    const localPdf = activePacket.files.find((file) => /\.pdf$/i.test(file.filename))
    if (!fetchedPaper && localPdf && localPdf.text.trim()) {
      const assessed = assessCoverage({ text: localPdf.text, abstractLanding: localPdf.filename === "abstract.txt" })
      if (assessed.refuse) return { ok: false, code: "thin-text", message: assessed.message }
    }
    let paperPlan: PaperDelivery | null = null
    let paperText = ""
    let charsSent = 0
    let partsAcked = 0
    let lastChunk = ""
    const reportSent = (info: { label: string; actual: string; pending: string; chunk: string }) => {
      lastChunk = info.chunk
    }
    const sendingHooks = { ...hooks, onVerified: reportSent }
    let planned = planDelivery(activePacket, providerForPlan)
    let steps = planned.steps
    let replacedPlan = false
    if (fetchedPaper && activePacket.textUrl) {
      const panelLine = fullTextPanelLine(fetchedPaper)
      if (panelLine.startsWith(THIN_BODY_MESSAGE) || panelLine.startsWith(INCOMPLETE_TEXT_MESSAGE)) return { ok: false, code: "thin-text", message: panelLine }
      if (fullTextMissing || isAbstractOnlyPage(fetchedPaper)) {
        notice = panelLine.startsWith("Abstract only") ? panelLine : "Full text unavailable"
        hooks.onProgress?.(notice)
        steps = steps.map((step) => (step.link ? { ...step, text: withFullTextUnavailable(linkReadingPrompt(activePacket.textUrl ?? "", activePacket.instructions)) } : step))
      } else {
        const reviewed = paperForReviewer(fetchedPaper)
        paperText = reviewed
        paperPlan = paperDeliveryPlan({
          url: activePacket.textUrl,
          instructions: activePacket.instructions,
          paper: reviewed,
          sourceChars: reviewed.length,
          oneMessage: oneMessageLimit(provider),
          prompt: linkReadingPrompt,
        })
        const shorter = activePacket.localExtractChars ? serverShorterWarning(reviewed.length, activePacket.localExtractChars) : ""
        notice = [paperPlan.notice, shorter].filter(Boolean).join(" ")
        hooks.onProgress?.(notice)
        steps = stepsFromPlan(paperPlan)
        replacedPlan = true
      }
    } else if (!activePacket.textUrl) {
      const pasted = activePacket.files.map((file) => file.text).join("\n\n")
      const oneMessage = oneMessageLimit(providerForPlan)
      if (pasted.length > messagePartSize(oneMessage)) {
        paperText = pasted
        paperPlan = paperDeliveryPlan({
          url: "",
          instructions: activePacket.instructions,
          paper: pasted,
          sourceChars: pasted.length,
          oneMessage,
          prompt: linkReadingPrompt,
        })
        notice = paperPlan.notice
        hooks.onProgress?.(notice)
        steps = stepsFromPlan(paperPlan, sourceBanner(activePacket.instructions))
        replacedPlan = true
      } else if (pasted.trim()) {
        notice = deliveryLine(pasted.length, pasted.length, 0, 1)
        hooks.onProgress?.(notice)
      }
    }
    if (!replacedPlan && planned.warning) hooks.onProgress?.(planned.warning)
    let fellBack = false
    let linkFellBack = false
    let partRetry = false
    let route: "link" | "paste" = activePacket.textUrl ? "link" : "paste"
    note(hooks, "Review route", route, route === "link" ? `Review route: public text link. ${activePacket.textUrl}` : "Review route: pasted paper.")
    for (let index = 0; index < steps.length; index += 1) {
      const step = steps[index]
      if (!step) continue
      const ackToken = ackTokenInPrompt(step.text)
      const paperPart = Boolean(ackToken)
      const label = step.link
        ? "public text link"
        : paperPart && paperPlan
          ? `paper part ${partsAcked + 1} of ${paperPlan.parts}`
          : `part ${step.index} of ${step.total}`
      hooks.onProgress?.(`Sending ${label} on ${provider.label}. Stay on this tab.`)
      const stepHooks = paperPart
        ? {
            ...sendingHooks,
            stepTimeoutMs: Math.min(sendingHooks.stepTimeoutMs ?? PART_REPLY_TIMEOUT_MS, PART_REPLY_TIMEOUT_MS),
            replySilentMs: Math.min(sendingHooks.replySilentMs ?? PART_REPLY_TIMEOUT_MS, PART_REPLY_TIMEOUT_MS),
            stableMs: Math.min(sendingHooks.stableMs ?? 3_000, 3_000),
          }
        : sendingHooks
      try {
        const reply = await sendStep(doc, provider, step, stepHooks, label)
        partRetry = false
        if (step.link && !linkFellBack && (couldNotReadPaper(reply) || textPageUntrusted(reply))) {
          linkFellBack = true
          route = "paste"
          notice = TEXT_PAGE_NOTE
          hooks.onProgress?.(`${TEXT_PAGE_NOTE}. Review route: pasted paper.`)
          const { textUrl: dropped, ...rest } = activePacket
          void dropped
          activePacket = rest
          paperPlan = null
          paperText = ""
          planned = planDelivery(activePacket, providerForPlan)
          steps = planned.steps
          if (planned.warning) hooks.onProgress?.(planned.warning)
          index = -1
          continue
        }
        const partMeta = partIndexFromPrompt(step.text)
        if (paperPart && partMeta && !replyAcksPart(reply, partMeta.index, partMeta.total, ackToken)) {
          throw new TurnError("timeout", `Paper part ${partsAcked + 1} of ${paperPlan?.parts ?? step.total} was not acknowledged.`)
        }
        if (paperPart && paperPlan) {
          const partChars = paperPlan.partChars[partsAcked] ?? 0
          partsAcked += 1
          charsSent += partChars
          notice = [deliveryLine(charsSent, paperPlan.extracted, partsAcked, paperPlan.parts), notice?.includes("shorter than the PDF") ? notice.slice(notice.indexOf("The paper-text copy")) : ""].filter(Boolean).join(" ")
          hooks.onProgress?.(notice)
        }
        if (step.final) {
          if (paperPlan && paperPlan.parts === 1 && partsAcked === 0) {
            const covered = lastChunk ? verifiedPaperChars(lastChunk, paperText) : 0
            if (covered >= paperPlan.extracted) {
              charsSent = paperPlan.extracted
              partsAcked = 1
              notice = deliveryLine(charsSent, paperPlan.extracted, partsAcked, paperPlan.parts)
            }
          }
          if (!paperPlan && charsSent === 0) {
            const pasted = activePacket.files.map((file) => file.text).join("\n\n")
            if (pasted.trim()) {
              charsSent = lastChunk ? verifiedPaperChars(lastChunk, pasted) : pasted.length
              if (charsSent === 0) charsSent = pasted.length
              partsAcked = charsSent >= pasted.length ? 1 : 0
              const line = deliveryLine(charsSent, pasted.length, partsAcked, 1)
              notice = !notice || notice.startsWith("sent ") ? line : `${notice} ${line}`
            }
          }
          const extracted = paperPlan?.extracted ?? charsSent
          const parts = paperPlan?.parts ?? (charsSent > 0 ? 1 : 0)
          const sentText = paperPlan ? paperForReviewer(fetchedPaper) : activePacket.files.map((file) => file.text).join("\n\n")
          const abstractOnly = Boolean(notice?.startsWith("Abstract only") || notice?.includes("Abstract only"))
          if (paperPlan && !deliveryComplete(charsSent, extracted, partsAcked, parts)) {
            return { ok: false, code: "partial-text", message: `${deliveryLine(charsSent, extracted, partsAcked, parts)}. The paper was not sent in full, so this review was not kept.` }
          }
          return {
            ok: true,
            text: reply,
            steps: steps.length,
            route,
            ...(notice ? { notice } : {}),
            textSha256: sentText ? await sha256Hex(sentText) : "",
            textChars: charsSent,
            textExtracted: extracted,
            textParts: parts,
            textPartsAcked: partsAcked,
            abstractOnly,
          }
        }
      } catch (error) {
        if (paperPart && !partRetry && error instanceof TurnError && (error.code === "timeout" || error.code === "send-timeout")) {
          partRetry = true
          hooks.onProgress?.(`Paper part ${step.index} did not get a new OK. Sending that part once more.`)
          index -= 1
          continue
        }
        partRetry = false
        if (error instanceof TurnError && error.code === "upload-miss" && !fellBack) {
          fellBack = true
          hooks.onProgress?.(`${provider.label} did not accept the file. Pasting the paper in parts instead.`)
          providerForPlan = { ...provider, fileUpload: false }
          planned = planDelivery(activePacket, providerForPlan)
          steps = planned.steps
          if (planned.warning) hooks.onProgress?.(planned.warning)
          index = -1
          continue
        }
        throw error
      }
    }
    return { ok: false, code: "empty", message: `${provider.label} finished without a final reply. The tab stays open.` }
  } catch (error) {
    if (error instanceof TurnError) return { ok: false, code: error.code, message: error.message }
    const message = error instanceof Error ? error.message : "The web chat run failed."
    return { ok: false, code: "error", message }
  }
}
