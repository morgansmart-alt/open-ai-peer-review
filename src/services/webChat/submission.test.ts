import { describe, expect, it } from "vitest"
import { afterDefenceLine, overallFor } from "../../domain/criteria.ts"
import { officialCriteria } from "../../domain/officialCriteria.ts"
import { buildRanking } from "../../domain/ranking.ts"
import { ladderTier } from "../../domain/fidelity.ts"
import { analysisToStore } from "../jsonText.ts"
import { alreadyOnBoardMessage, decideWebChatSubmission, publishedStatus, submissionFromReview, submissionToStored, toSubmissionRow, validateWebChatSubmission, WEB_CHAT_SUBMIT_URL } from "./submission.ts"
import { linkDraft, panelResult, verifiedPaperChars } from "./paperBody.ts"
import { leaderboardRequest } from "./submit.ts"
import { WEB_CHAT_SOURCE, UNCALIBRATED_WEB_CHAT_TIER } from "./protocol.ts"
import type { StoredReview } from "../../domain/types.ts"

function scores(score: number) {
  return officialCriteria.criteria.map((criterion) => ({ criterionId: criterion.id, score }))
}

function payload(overall: number, recommendation: string, extra: Record<string, unknown> = {}) {
  return {
    source: WEB_CHAT_SOURCE,
    tier: UNCALIBRATED_WEB_CHAT_TIER,
    paper: { title: "A public note", doi: "10.5281/zenodo.18916931", url: "https://zenodo.org/records/18916931" },
    site: "Grok",
    model: "Grok on grok.com (web chat, uncalibrated)",
    criteriaVersion: officialCriteria.version,
    scores: scores(70),
    summary: "The record states a narrow claim and shows the weighing steps that support it, with the season limit written in the text.",
    overallScore: overall,
    recommendation,
    createdAt: "2026-11-22T00:00:00.000Z",
    ...extra,
  }
}

describe("web-chat submission", () => {
  it("posts to the production AIR site path", () => {
    expect(WEB_CHAT_SUBMIT_URL).toBe("https://lotswxboafsenmszijpf.supabase.co/functions/v1/submit-web-chat")
  })

  it("accepts a matching score and rejects a mismatch, a private link, and extra fields", () => {
    const good = validateWebChatSubmission(payload(70, "revise"))
    expect(good.ok).toBe(true)
    if (!good.ok) return
    expect(JSON.stringify(good.submission)).not.toContain("instructions")
    expect(JSON.stringify(good.submission)).not.toContain("share.google")
    const clash = validateWebChatSubmission(payload(95, "encourage"))
    expect(clash.ok).toBe(false)
    if (!clash.ok) expect(clash.error).toContain("Scoring mismatch")
    const leaked = validateWebChatSubmission({
      ...payload(70, "revise"),
      summary: "The record states a narrow claim and shows the weighing steps. https://share.google/aimode/SECRET",
    })
    expect(leaked.ok).toBe(true)
    if (leaked.ok) expect(JSON.stringify(leaked.submission)).not.toContain("SECRET")
    const extra = validateWebChatSubmission({ ...payload(70, "revise"), instructions: "the whole prompt" })
    expect(extra.ok).toBe(false)
    const decimal = validateWebChatSubmission(payload(70.25, "revise"))
    expect(decimal.ok).toBe(true)
    if (decimal.ok) {
      expect(decimal.submission.overallScore).toBe(70.25)
      expect(toSubmissionRow(decimal.submission).blind_score).toBe(70.25)
    }
    const rounded = validateWebChatSubmission(payload(70.256, "revise"))
    expect(rounded.ok).toBe(true)
    if (rounded.ok) expect(rounded.submission.overallScore).toBe(70.26)
    const defended = validateWebChatSubmission(payload(70, "revise", {
      defended: {
        label: "after author defence",
        overallScore: 70.5,
        recommendation: "revise",
        summary: payload(70, "revise").summary,
        scores: scores(70),
      },
    }))
    expect(defended.ok).toBe(true)
    if (defended.ok) {
      expect(defended.submission.defended?.overallScore).toBe(70.5)
      expect(toSubmissionRow(defended.submission).defended_score).toBe(70.5)
    }
    const fraction = validateWebChatSubmission({
      ...payload(70, "revise"),
      scores: scores(70).map((item, index) => (index === 0 ? { ...item, score: 70.5 } : item)),
    })
    expect(fraction.ok).toBe(false)
    const huge = validateWebChatSubmission(payload(140.2, "accept"))
    expect(huge.ok).toBe(false)
  })

  it("rate-limits a burst and treats the same paper, site, and model as one row", () => {
    const body = payload(70, "revise")
    const first = decideWebChatSubmission(body, { recentCount: 0, existingIds: [] })
    expect(first.ok && first.duplicate).toBe(false)
    if (!first.ok) return
    const again = decideWebChatSubmission(body, { recentCount: 0, existingIds: [first.row.id] })
    expect(again.ok && again.duplicate).toBe(true)
    const limited = decideWebChatSubmission(body, { recentCount: 12, existingIds: [] })
    expect(limited.ok).toBe(false)
    if (!limited.ok) expect(limited.status).toBe(429)
    const otherSite = decideWebChatSubmission({ ...body, site: "Claude" }, { recentCount: 0, existingIds: [first.row.id] })
    expect(otherSite.ok && otherSite.duplicate).toBe(false)
    const otherModel = decideWebChatSubmission(
      { ...body, model: "Grok on grok.com · Expert (web chat, uncalibrated)" },
      { recentCount: 0, existingIds: [first.row.id] },
    )
    expect(otherModel.ok && otherModel.duplicate).toBe(false)
    if (otherModel.ok && first.ok) expect(otherModel.row.id).not.toBe(first.row.id)
  })

  it("keeps a sent score off the calibrated board and the two-family count", () => {
    const decision = decideWebChatSubmission(payload(70, "revise"), { recentCount: 0, existingIds: [] })
    expect(decision.ok).toBe(true)
    if (!decision.ok) return
    const review = {
      id: decision.row.id,
      sample: false,
      mock: false,
      doi: decision.row.doi,
      recordId: "18916931",
      conceptRecordId: "18916931",
      recordVersion: "web-chat",
      title: "A public note",
      creators: [],
      keywords: [],
      publicationDate: "",
      license: "",
      assessorId: "Grok",
      modelId: decision.row.model,
      provider: "compatible",
      criteriaId: "air",
      criteriaVersion: officialCriteria.version,
      customCriteria: false,
      tier: "uncalibrated web-chat",
      source: "web-chat extension",
      report: {
        summary: payload(70, "revise").summary,
        scores: scores(70).map((score) => ({ ...score, rationale: "Cited in the record.", citations: [] })),
        overallScore: 70,
        ideaScore: 70,
        recommendation: "revise",
        scale: 100,
        strengths: [],
        majorIssues: [],
        minorIssues: [],
        questionsForAuthors: [],
        suggestedNextSteps: [],
      },
      outputHash: "x",
      createdAt: "2026-11-22T00:00:00.000Z",
    } satisfies StoredReview
    expect(buildRanking({ reviews: [review], nodes: [], issues: [], claims: [] })).toEqual([])
    expect(ladderTier([review], [])).toBe("free-web-chat")
    const blocked = submissionFromReview(
      { ...review, report: { ...review.report, overallScore: 99, recommendation: "encourage" } },
      "Grok",
    )
    expect(blocked.ok).toBe(false)
    const partial = submissionFromReview({ ...review, textExtracted: 429104, textChars: 42050, textParts: 11, textPartsAcked: 1 }, review.modelId)
    expect(partial.ok).toBe(false)
    if (!partial.ok) expect(partial.error).toContain("not sent in full")
    const abstractOnly = submissionFromReview({ ...review, abstractOnly: true }, review.modelId)
    expect(abstractOnly.ok).toBe(false)
    if (!abstractOnly.ok) expect(abstractOnly.error).toContain("Abstract only")
    const local = submissionFromReview({ ...review, doi: "local-file", paperUrl: "" }, review.modelId)
    expect(local.ok).toBe(false)
    if (!local.ok) expect(local.error).toContain("no DOI or paper link")
    const linked = submissionFromReview({ ...review, doi: "local-file", paperUrl: "https://arxiv.org/pdf/2401.00001" }, review.modelId)
    expect(linked.ok).toBe(true)
    if (linked.ok) expect(linked.submission.paper.url).toContain("arxiv.org")
    const xModel = "Grok on x.com · Auto (web chat, uncalibrated)"
    const onX = submissionFromReview(
      { ...review, doi: "10.5281/zenodo.999001", paperUrl: "https://zenodo.org/records/999001", modelId: xModel, title: "Quantized Inertia" },
      xModel,
    )
    expect(onX.ok).toBe(true)
    if (onX.ok) {
      expect(onX.submission.site).toBe(xModel)
      expect(onX.submission.model).toBe(xModel)
      expect(onX.submission.paper.doi).toBe("10.5281/zenodo.999001")
      expect(publishedStatus("Quantized Inertia", onX.submission, false)).toBe("Published: Quantized Inertia · 10.5281/zenodo.999001 · 70.00")
    }
    expect(leaderboardRequest("")).toEqual({ ok: false, error: "This extension build has no leaderboard key, so the score was not sent." })
    expect(leaderboardRequest(" public-anon ")?.ok).toBe(true)
  })

  it("posts uncited scores and an optional global-goals bonus that the server accepts", () => {
    const uncitedIds = new Set(["impact", "world-class", "testability", "estimated-value"])
    const reportScores = officialCriteria.criteria.flatMap((criterion) => {
      if (criterion.id === "global-goals") return []
      return [{
        criterionId: criterion.id,
        score: uncitedIds.has(criterion.id) ? 0 : 100,
        rationale: `${criterion.name} is supported by a passage a reader can find, with the remaining gap named.`,
        citations: [] as { quote: string; location: string }[],
        ...(uncitedIds.has(criterion.id) ? { uncited: true } : {}),
      }]
    })
    const overall = overallFor(reportScores, officialCriteria)
    expect(overall).not.toBeNull()
    const review = {
      ...({
        id: "web-uncited",
        sample: false,
        mock: false,
        doi: "10.5281/zenodo.18916931",
        recordId: "18916931",
        conceptRecordId: "18916931",
        recordVersion: "web-chat",
        title: "A public note",
        creators: [],
        keywords: [],
        publicationDate: "",
        license: "",
        assessorId: "Grok",
        modelId: "Grok on grok.com (web chat, uncalibrated)",
        provider: "compatible",
        criteriaId: "air",
        criteriaVersion: officialCriteria.version,
        customCriteria: false,
        tier: "uncalibrated web-chat",
        source: "web-chat extension",
        paperUrl: "https://zenodo.org/records/18916931",
        report: {
          summary: payload(80, "encourage").summary,
          scores: reportScores,
          overallScore: overall ?? 0,
          ideaScore: overall ?? 0,
          recommendation: "encourage",
          scale: 100,
          strengths: [],
          majorIssues: [],
          minorIssues: [],
          questionsForAuthors: [],
          suggestedNextSteps: [],
        },
        outputHash: "x",
        createdAt: "2026-11-22T00:00:00.000Z",
      } satisfies StoredReview),
    }
    const client = submissionFromReview(review, "Grok")
    expect(client.ok).toBe(true)
    if (!client.ok) return
    expect(client.submission.scores.some((score) => score.criterionId === "global-goals")).toBe(false)
    expect(client.submission.scores.find((score) => score.criterionId === "estimated-value")?.uncited).toBe(true)
    expect(client.submission.overallScore).toBe(overall)
    const server = validateWebChatSubmission(client.submission)
    expect(server.ok).toBe(true)
    if (!server.ok) return
    expect(server.submission.overallScore).toBe(client.submission.overallScore)
    expect(server.submission.scores.find((score) => score.criterionId === "estimated-value")?.uncited).toBe(true)
    const row = toSubmissionRow(server.submission)
    expect(row.payload.scores.find((score) => score.criterionId === "estimated-value")?.uncited).toBe(true)
    expect(row.blind_score).toBe(overall)
    const fullWeight = validateWebChatSubmission({
      ...client.submission,
      scores: client.submission.scores.map(({ uncited: dropped, ...score }) => {
        void dropped
        return score
      }),
    })
    expect(fullWeight.ok).toBe(false)
    if (!fullWeight.ok) expect(fullWeight.error).toContain("Scoring mismatch")
  })

  it("keeps an after-defence overall when the sheet is incomplete or disagrees with its own weights", () => {
    const near = validateWebChatSubmission(payload(65.02, "encourage", {
      defended: {
        label: "after author defence",
        overallScore: 65,
        recommendation: "encourage",
        summary: payload(65, "encourage").summary,
        scores: scores(80),
      },
    }))
    expect(near.ok).toBe(true)
    if (!near.ok) return
    expect(near.submission.overallScore).toBe(65.02)
    expect(near.submission.defended?.overallScore).toBe(65)
    expect(toSubmissionRow(near.submission).defended_score).toBe(65)
    const stored = submissionToStored(near.submission)
    expect(afterDefenceLine(stored.defended?.overallScore)).toBe(" · after author defence 65.00")
    expect(afterDefenceLine(stored.report.overallScore)).toBe(" · after author defence 65.02")
    expect(afterDefenceLine(0)).toBe(" · after author defence 0.00")
    expect(afterDefenceLine(undefined)).toBe("")
    const review = {
      id: "web-defended",
      sample: false,
      mock: false,
      doi: "10.5281/zenodo.18706746",
      recordId: "18706746",
      conceptRecordId: "18706746",
      recordVersion: "web-chat",
      title: "Quantized Inertia",
      creators: [],
      keywords: [],
      publicationDate: "",
      license: "",
      assessorId: "Grok",
      modelId: "Grok on grok.com · Auto (web chat, uncalibrated)",
      provider: "compatible",
      criteriaId: "air",
      criteriaVersion: officialCriteria.version,
      customCriteria: false,
      tier: "uncalibrated web-chat",
      source: "web-chat extension",
      paperUrl: "https://zenodo.org/records/18706746",
      report: {
        summary: payload(70, "encourage").summary,
        scores: scores(70).map((score) => ({ ...score, rationale: "Cited in the record.", citations: [] as { quote: string; location: string }[] })),
        overallScore: 70,
        ideaScore: 70,
        recommendation: "encourage",
        scale: 100,
        strengths: [],
        majorIssues: [],
        minorIssues: [],
        questionsForAuthors: [],
        suggestedNextSteps: [],
      },
      defended: {
        label: "after author defence" as const,
        overallScore: 65,
        recommendation: "encourage",
        summary: "short",
        scores: [{ criterionId: "clarity", score: 70, uncited: true }],
      },
      outputHash: "x",
      createdAt: "2026-11-25T00:47:32.000Z",
    } satisfies StoredReview
    const client = submissionFromReview(review, review.modelId)
    expect(client.ok).toBe(true)
    if (!client.ok) return
    expect(client.submission.defended?.overallScore).toBe(65)
    expect(client.submission.defended?.scores.find((score) => score.criterionId === "clarity")?.uncited).toBe(true)
    const server = validateWebChatSubmission(client.submission)
    expect(server.ok).toBe(true)
    if (!server.ok) return
    expect(toSubmissionRow(server.submission).defended_score).toBe(65)
    const withAnalysis = validateWebChatSubmission(payload(70, "revise", {
      analysis: "I read the paper first. The yield is measured in the results. https://share.google/aimode/SECRET",
    }))
    expect(withAnalysis.ok).toBe(true)
    if (withAnalysis.ok) {
      expect(withAnalysis.submission.analysis).toContain("I read the paper first")
      expect(withAnalysis.submission.analysis).not.toContain("SECRET")
      expect(toSubmissionRow(withAnalysis.submission).payload.analysis).toContain("I read the paper first")
    const long = "The yield is measured. ".repeat(700)
    const both = validateWebChatSubmission(payload(70, "revise", {
      analysis: long,
      defenceAnalysis: "The defence argues the limit is already stated in the results section of the record.",
    }))
    expect(both.ok).toBe(true)
    if (both.ok) {
      expect(both.submission.analysis?.length).toBe(12_000)
      expect(both.submission.defenceAnalysis).toContain("defence argues")
      expect(toSubmissionRow(both.submission).payload.defenceAnalysis).toContain("defence argues")
    }
      expect(toSubmissionRow(withAnalysis.submission).blind_score).toBe(70)
    }
    expect(server.submission.defended?.scores).toEqual([{ criterionId: "clarity", score: 70, uncited: true }])
  })

  it("stores the text receipt and keeps prose when the reply is only JSON", () => {
    const sha = "a".repeat(64)
    const withReceipt = validateWebChatSubmission(payload(70, "revise", {
      analysis: "I read the paper first. The yield is measured in the results and the limit is named.",
      textSha256: sha,
      textChars: 429104,
      textExtracted: 429104,
      textParts: 11,
      textPartsAcked: 11,
    }))
    expect(withReceipt.ok).toBe(true)
    if (withReceipt.ok) {
      expect(withReceipt.submission.textSha256).toBe(sha)
      expect(withReceipt.submission.textChars).toBe(429104)
      expect(withReceipt.submission.textParts).toBe(11)
      expect(toSubmissionRow(withReceipt.submission).payload.textSha256).toBe(sha)
    }
    const summary = "The record states a narrow claim and shows the weighing steps that support it, with the season limit written in the text."
    expect(analysisToStore(`{"summary":"${summary}","overallScore":70}`, summary)).toBe(summary)
    expect(alreadyOnBoardMessage("Carbon budget", 68.27, "2026-12-04T10:00:00.000Z")).toBe("Already on board: Carbon budget · existing score 68.27 · 2026-12-04. A new review of the same DOI, site, and model is not stored.")
    const paper = "A public note of the carbon budget."
    const composer = `You are an AIR reviewer.\n\n${paper}\n\nScore that paper.`
    expect(verifiedPaperChars(composer, paper)).toBe(paper.length)
    expect(verifiedPaperChars(composer, paper)).toBeLessThan(composer.length)
    expect(linkDraft("https://zenodo.o", "https://zenodo.org/records/437445", true)).toBe("https://zenodo.org/records/437445")
    expect(linkDraft("https://zenodo.org/records/437445", null, false)).toBe("https://zenodo.org/records/437445")
    expect(panelResult({ title: "Old paper" }, true)).toBeNull()
  })
})
