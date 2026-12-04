import { conversationPromptBlock } from "../domain/conversationLinks.ts"
import { globalGoals } from "../domain/goals.ts"
import type { ConversationLink } from "../domain/conversationLinks.ts"
import type { CriteriaSet, MajorIssue, ReviewReport } from "../domain/types.ts"
import type { RelatedSnippet, ZenodoRecord } from "./zenodo.ts"
import { anchorExcerpts, sectionsFor } from "./textTools.ts"

/** Safe single-call size. 1M-token models can take about 1.4M characters; a 200k-token model about 400k. */
export function singleCallCharBudget(provider: string): number {
  if (provider === "gemini" || provider === "xai" || provider === "openai") return 1_400_000
  if (provider === "anthropic") return 400_000
  return 350_000
}

export function textFitsSingleCall(documents: { text: string }[], provider: string): boolean {
  const total = documents.reduce((sum, document) => sum + document.text.length, 0)
  return total <= singleCallCharBudget(provider)
}

/** The reviewer writes the analysis first. The score sheet is the last fenced block. */
export const CAREFUL_REVIEW_ENDING =
  "Take your time. Read the whole paper and reason it through as a careful peer reviewer: write your analysis in plain prose first, criterion by criterion, quoting the passages you rely on. There is no length limit and no rush. When your analysis is finished, end your reply with the score sheet as one JSON object inside a ```json fenced block."

export const CAREFUL_DEFENCE_ENDING =
  "Take your time. Argue the defence fully in prose, criterion by criterion, quoting the passages you rely on. There is no length limit and no rush. When that argument is finished, end your reply with the revised score sheet as one JSON object inside a ```json fenced block."

export function reviewSystemPrompt(criteria: CriteriaSet): string {
  return [
    "You are an AIR reviewer. Quote and cite only the paper text you were given. Do not invent data, results or citations. For estimated-value only, you may size a market in orders of magnitude from general knowledge, and you must label each such figure as a reviewer estimate that is not from the paper. Do not ask for an attachment.",
    CAREFUL_REVIEW_ENDING,
    "Judge the work on its logic and evidence. Do not score author credentials, affiliations, reputation, or identity. If those appear, ignore them.",
    "Be specific and kind. Every criticism needs a way to resolve it.",
    "Quote only passages that appear in the text you were given. Do not invent page numbers, results, or citations.",
    `Score every criterion with an integer from ${criteria.scale.min} to ${criteria.scale.max}.`,
    "Include air_feedback about AIR itself. Give at least one concrete, honest item: an unclear or misfitting criterion, a profile that does not fit, missing context or files, a prompt problem, a rubric suggestion, or a correction to your own scoring. If a field does not apply, write \"none\" and the reason, for example \"none: the data profile matched this record\". Never use an empty string. This note must not change any score.",
    criteria.scale.max >= 100
      ? "The board is out of 100. AIR computes the overall itself: the weighted mean of the criteria, capped at 95, plus up to 5 points for proof-status. Global goals is a bonus and changes nothing. Being unproven costs points only in proof-status. Working towards a documented public goal is a nice-to-have, not a requirement, and it must not change overallScore, ideaScore, or the score band. Score global-goals anyway, including when the work enables other work. If you state overallScore, keep it within 10 points of that figure. recommendation must match the band: accept or encourage from 80 (accept means sound as it stands; encourage means the idea is ready to build on), revise from 60, major-revision from 40, otherwise not-ready."
      : "",
    criteria.criteria.some((criterion) => criterion.id === "estimated-value")
      ? ""
      : "This profile does not score estimated project value. Omit valueEstimate. Use accept when the work is sound as it stands.",
    "Image pixels are not read. When the text says Figures not read, say so on availability. Do not treat an unseen figure as missing data unless the claim needs the image itself.",
    criteria.reportSchema === "0.2"
      ? [
          "On every score set confidence to low, medium, or high. Untested is not the same as wrong. Possible is not proven, and unproven is not wrong. A CHALLENGES physics class is not an automatic fail.",
          "Scale criteria (impact, estimated-value, global-goals, world-class originality) assume the claims hold. Do not lower them because a result is unmeasured. Whether the claims can hold is scored in feasibility, testability and physics; whether they have been shown to hold is scored only in proof-status.",
          "EXTENDS means the work widens current understanding while staying inside the known laws: a new mechanism, an untested regime, or a boundary the laws already allow. EXTENDS never triggers a law-break ceiling. CHALLENGES means the paper contradicts a specific established law. Name that law in physics.laws and put the contradicting passage in physics.contradictingQuote. If the paper gives a mechanism, a stated boundary condition, or a reconciling argument, set physics.clashAccount to accounted. Set physics.clashAccount to none only when the paper gives no such account. An unaccounted break (CHALLENGES, a named law, a quote, clashAccount none, and a physics score of 20 or below) caps the overall at 50 and the verdict at major-revision. A clash the paper accounts for does not.",
          "A simulation or verification run means a named script, an audit table, or a numerical cross-check. Say which of those the record contains, and set simulation.reported to that count. A sentence that only claims \"we simulated\" is not a completed run.",
          "Mark a global goal direct when the claim's own main function is what the goal calls for and the text, or a calculation from the text's own figures, bounds the contribution if the claim held.",
          "Under consistency, look for numbers carried over from an earlier version, an erratum, or a supplement after the text changed. Flag a stale figure.",
          "Quote only text marked as the paper or as VERBATIM EXCERPTS. A block labelled AI SECTION SUMMARIES is not the paper. Do not present a summary sentence as a quotation.",
        ].join("\n")
      : "",
    "Principles:",
    ...criteria.principles.map((principle) => `- ${principle}`),
  ].join("\n")
}

function publicDoiUrl(doi: string | undefined): string | null {
  const cleaned = (doi ?? "").trim().replace(/^https?:\/\/doi\.org\//i, "").replace(/^doi:/i, "")
  if (!/^10\.\S+/.test(cleaned)) return null
  return `https://doi.org/${cleaned}`
}

function zenodoRecordsUrl(id: string | undefined): string | null {
  const cleaned = (id ?? "").trim()
  if (!/^\d+$/.test(cleaned)) return null
  return `https://zenodo.org/records/${cleaned}`
}

/**
 * Public source links for the reviewer. Private AI chat links are never included here.
 * A local upload with no Zenodo id returns an empty string.
 */
export function sourceRecordBlock(record: ZenodoRecord): string {
  const versionUrl = zenodoRecordsUrl(record.id) || ((record.htmlUrl ?? "").startsWith("https://zenodo.org/records/") ? record.htmlUrl : "")
  const doiUrl = publicDoiUrl(record.doi)
  const conceptUrl = zenodoRecordsUrl(record.conceptId)
  const conceptDoiUrl = publicDoiUrl(record.conceptDoi)
  const lines = [
    "Source record. These are the public record links. Cite them and use them to cross-check versions. They are not private chat links.",
  ]
  if (versionUrl) lines.push(`This version: ${versionUrl}`)
  if (doiUrl) lines.push(`DOI: ${doiUrl}`)
  if (conceptUrl) lines.push(`Concept record (all versions): ${conceptUrl}`)
  if (conceptDoiUrl && conceptDoiUrl !== doiUrl) lines.push(`Concept DOI: ${conceptDoiUrl}`)
  if (lines.length === 1) return ""
  return lines.join("\n")
}

function compactAnchors(bands: { min: number; max: number; label: string }[] | undefined): string {
  if (!bands || bands.length === 0) return ""
  return `Anchors: ${bands.map((band) => `${band.min}–${band.max} ${band.label}`).join("; ")}.`
}

function leadSentence(description: string): string {
  const sentence = description.split(/(?<=\.)\s/)[0]?.trim() ?? ""
  return sentence || description.trim()
}

export function reviewUserPrompt(
  record: ZenodoRecord,
  criteria: CriteriaSet,
  packet: string,
  conversations: ConversationLink[] = [],
  options?: { compact?: boolean },
): string {
  const schema = {
    summary: "string, as long as it needs to be",
    scores: criteria.criteria.map((criterion) => ({
      criterionId: criterion.id,
      score: `${criteria.scale.min}-${criteria.scale.max}`,
      rationale: "string citing the record",
      citations: [{ quote: "verbatim", location: "file or section" }],
      ...(criteria.reportSchema === "0.2" ? { confidence: "low | medium | high" } : {}),
    })),
    ...(criteria.reportSchema === "0.2"
      ? {
          ontologyClass: "physical-testable | physical-not-yet-testable | logical-mathematical | metaphysical-philosophical",
          physics: {
            classification: "CONSISTENT | EXTENDS | CHALLENGES",
            laws: ["the specific established law, when one is challenged"],
            contradictingQuote: "verbatim passage that contradicts that law, or empty",
            clashAccount: "accounted | none",
            howAddressed: "the mechanism, boundary, or reconciling argument, or a statement that the paper gives none",
          },
          simulation: { reported: "integer or null", passed: "integer or null", methods: "string", inputsAvailable: false },
          ...(criteria.criteria.some((criterion) => criterion.id === "estimated-value")
            ? {
                valueEstimate: {
                  assumptions: ["string"],
                  marketDisruption: "string",
                  addressableMarket: { low: "string", central: "string", high: "string", unit: "string", basis: "reviewer estimate from general knowledge | from the paper" },
                  units: { low: "string", central: "string", high: "string", unit: "string" },
                  valuePerUnit: { low: "string", central: "string", high: "string", unit: "string" },
                  overallBenefit: { low: "string", central: "string", high: "string", unit: "string" },
                },
              }
            : {}),
          goals: options?.compact
            ? [{ goalId: "id from the documented goals", level: "none | indirect | partial | direct", note: "string" }]
            : globalGoals.goals.map((goal) => ({ goalId: goal.id, level: "none | indirect | partial | direct", note: "string" })),
        }
      : {}),
    overallScore: criteria.scale.max >= 100 ? "<0-100>" : `<${criteria.scale.min}-${criteria.scale.max}>`,
    recommendation: `<${criteria.recommendationCategories.map((item) => item.id).join("|")}>`,
    strengths: ["<strength>"],
    majorIssues: [{ criterionId: "id", claim: "what is wrong", quotedPassage: "verbatim or empty", reason: "why it matters and how to fix it" }],
    minorIssues: ["string"],
    questionsForAuthors: ["<question>"],
    suggestedNextSteps: ["string"],
    air_feedback: {
      criteria: "A concrete note, or \"none\" with a reason. Never an empty string.",
      profile: "A concrete note, or \"none\" with a reason. Never an empty string.",
      missingContext: "A concrete note, or \"none\" with a reason. Never an empty string.",
      prompt: "A concrete note, or \"none\" with a reason. Never an empty string.",
      rubric: "A concrete note, or \"none\" with a reason. Never an empty string.",
      scoringProcess: "A concrete note, or \"none\" with a reason. Never an empty string. Do not change the scores to match this note.",
    },
  }
  const guide = criteria.criteria
    .map((criterion) => {
      const bands = options?.compact ? compactAnchors(criterion.bands) : (criterion.bands?.map((band) => `${band.min}-${band.max}: ${band.label}`).join(" ") ?? "")
      const weightNote = criterion.id === "global-goals" ? ", bonus, not in the overall" : criterion.id === "proof-status" ? ", at most 5 points" : ""
      const description = options?.compact ? leadSentence(criterion.description) : criterion.description
      return `${criterion.id} (weight ${criterion.weight}${weightNote}): ${criterion.name}. ${description} Guidance: ${criterion.guidance} ${bands}`.trim()
    })
    .join("\n")
  const goalsGuide =
    criteria.reportSchema === "0.2"
      ? options?.compact
        ? "global-goals is optional recognition. Score it, and leave it out of overallScore and ideaScore. Use the whole scale: score the anchor the paper meets, and do not hold a score back because the work is unproven. Do not treat a missing market figure, prototype, or estimated value as a fail on a reference, dataset, or standards paper. limitations scores whether the text says how the work can fail."
        : ["Documented goals you may score against. Do not add goals that are not in this list.", ...globalGoals.goals.map((goal) => `- ${goal.id}: ${goal.statement} (${goal.sourceUrl})`)].join("\n")
      : ""
  return [
    `Record: ${record.title}`,
    `DOI: ${record.doi}`,
    `Version: ${record.recordVersion}`,
    `Date: ${record.publicationDate}`,
    `License: ${record.license || "unspecified"}`,
    `Keywords: ${record.keywords.join(", ") || "none"}`,
    "",
    sourceRecordBlock(record),
    "",
    "Criteria:",
    guide,
    goalsGuide,
    "",
    "Return JSON with this shape:",
    JSON.stringify(schema),
    "",
    conversationPromptBlock(conversations),
    "",
    "Use majorIssues only for failure modes a reviser must face. Leave it empty if nothing rises to that level.",
    "Fill air_feedback. At least one field must be a concrete observation, or \"none\" plus a reason. Do not return empty strings.",
    "",
    "Record text:",
    packet,
  ].join("\n")
}

export function buildPacket(record: ZenodoRecord, documents: { filename: string; text: string }[], summaries: string[] | null): string {
  const images = record.files.filter((file) => /^(png|jpe?g|gif|webp|tiff?|svg|bmp)$/i.test(file.extension))
  const figureLine =
    images.length > 0
      ? `Figures not read: ${images.map((file) => file.key).join(", ")}. Image pixels were not scored. Captions and alt text are included only when a PDF exposes them.`
      : ""
  const fileList = [record.files.map((file) => `- ${file.key} (${file.size} bytes)`).join("\n"), figureLine].filter(Boolean).join("\n")
  const description = record.description.slice(0, 4000)
  const verbatim = documents.map((document) => `## ${document.filename}\n${summaries ? anchorExcerpts(document.text) : document.text}`).join("\n\n")
  const body = summaries
    ? ["AI SECTION SUMMARIES (NOT VERBATIM QUOTES)", "Do not quote this block as paper text.", ...summaries, "", "VERBATIM EXCERPTS", verbatim].join("\n\n")
    : verbatim
  return [`Description:\n${description}`, `Files:\n${fileList || "- none"}`, body].join("\n\n")
}

export function shouldSummarize(documents: { text: string }[], provider = "compatible"): boolean {
  return !textFitsSingleCall(documents, provider)
}

export function chunksFor(documents: { filename: string; text: string }[]): { label: string; text: string }[] {
  return sectionsFor(documents)
}

export function summarySystemPrompt(): string {
  return "Summarise the section or sections below for a later peer review. One reply covers every section you are given. Preserve numbers, units, equations, named claims, limitations, and open questions, plus one or two short verbatim quotes from each section. Note where each section sits in the document. Plain text, under 500 words."
}

export function reduceSystemPrompt(): string {
  return "Combine these section notes into one digest for a peer review. Cover every section you are given, including the last ones. Keep numbers, equations, named claims, limitations, and one short verbatim quote from each section. Plain text."
}

export function sourceCheckPrompt(
  issue: Pick<MajorIssue, "claim" | "quotedPassage" | "reason" | "criterionId">,
  packet: string,
  related: RelatedSnippet[],
  conversations: ConversationLink[] = [],
): string {
  const linked = related.map((item) => `${item.doi} ${item.title}\n${item.description}`).join("\n\n") || "None loaded."
  return [
    "Decide whether the failure is addressed by the publication text.",
    "Return JSON: {\"result\":\"ADDRESSED\"|\"PARTIALLY_ADDRESSED\"|\"NOT_ADDRESSED\",\"explanation\":\"string\",\"citations\":[{\"quote\":\"verbatim\",\"location\":\"where\"}]}",
    "ADDRESSED means the publication text answers the failure with a passage a reader can check. A chat link is not a citation. PARTIALLY_ADDRESSED means the publication touches the topic but leaves the failure standing. NOT_ADDRESSED means you cannot find such a passage. Do not invent quotes. If you cannot open a conversation link, say so and do not guess its contents.",
    `Criterion: ${issue.criterionId}`,
    `Failure: ${issue.claim}`,
    `Quoted passage from the claim: ${issue.quotedPassage || "(none)"}`,
    `Why it was raised: ${issue.reason}`,
    "",
    "Related records:",
    linked,
    "",
    conversationPromptBlock(conversations),
    "",
    "Publication text:",
    packet,
  ].join("\n")
}

export function independentPrompt(report: ReviewReport, packet: string, criteria: CriteriaSet, conversations: ConversationLink[] = []): string {
  return [
    "You are an independent check on an existing AIR reading. Judge the reading against the record, not the author's identity.",
    "Return JSON only:",
    JSON.stringify({
      verdict: "pass | fail",
      summary: "string",
      judgements: criteria.criteria.map((criterion) => ({
        criterionId: criterion.id,
        agree: true,
        theirScore: 3,
        note: "string",
      })),
      errorsFound: ["string"],
      failureModes: [{ criterionId: "id", claim: "string", quotedPassage: "string", reason: "string" }],
    }),
    "pass means the original scores are defensible. fail means a material score is unsupported or a real error was missed. Cite only the publication text you were given. Never invent the contents of a conversation link.",
    "",
    conversationPromptBlock(conversations),
    "",
    "Original reading:",
    JSON.stringify(report),
    "",
    "Record:",
    packet,
  ].join("\n")
}

export function repairPrompt(raw: string, errors: string[]): string {
  return `The previous output was not valid AIR JSON. Return only a corrected JSON object. Keep the original judgements unless a field was missing or invalid.\nErrors:\n${errors.join("\n")}\n\nPrevious output:\n${raw.slice(0, 12_000)}`
}
