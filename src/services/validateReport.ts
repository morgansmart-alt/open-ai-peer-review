import { categoryLabel, clamp, ideaFor, isBonusCriterion, overallFor, unaccountedLawBreak } from "../domain/criteria.ts"
import { describeScoring } from "../domain/scoring.ts"
import { parseAirFeedback } from "./airFeedback.ts"
import { parseModelJson } from "./jsonText.ts"
import type {
  Citation,
  Confidence,
  CriteriaSet,
  GoalAlignment,
  GoalLevel,
  MajorIssue,
  OntologyClass,
  PhysicsCheck,
  ReviewReport,
  SimulationEvidence,
  ValueEstimate,
  ValueRange,
} from "../domain/types.ts"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function extractJsonValue(raw: string): unknown {
  const parsed = parseModelJson(raw)
  if (!parsed.ok) throw new Error(parsed.error)
  return parsed.value
}

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

function citationsFrom(value: unknown, errors: string[], path: string): Citation[] {
  if (!Array.isArray(value)) {
    errors.push(`${path} needs a citations array.`)
    return []
  }
  return value.flatMap((item) => {
    if (typeof item === "string") return [{ quote: item.slice(0, 500), location: "Record" }]
    if (!isRecord(item)) return []
    const quote = clip(item.quote ?? item.passage ?? item.text, 500)
    if (!quote) return []
    return [{ quote, location: clip(item.location ?? item.where ?? "Record", 160) || "Record" }]
  })
}

function stringArray(value: unknown, maxItems: number, maxLen: number): string[] {
  const items = typeof value === "string" ? [value] : Array.isArray(value) ? value : []
  return items
    .map((item) => clip(item, maxLen))
    .filter((item) => Boolean(item) && item.toLowerCase() !== "string")
    .slice(0, maxItems)
}

function criterionKey(raw: string, criteria: CriteriaSet): string {
  const compact = raw.toLowerCase().replace(/[_\s]+/g, "-").replace(/[^a-z0-9-]/g, "")
  const found = criteria.criteria.find(
    (item) => item.id === compact || item.id.replace(/-/g, "") === compact.replace(/-/g, "") || item.name.toLowerCase().replace(/[\s_]+/g, "-") === compact,
  )
  return found?.id ?? compact
}

function recommendationId(raw: string, criteria: CriteriaSet): string {
  const trimmed = raw.trim().toLowerCase().replace(/\s+/g, " ")
  const cleaned = trimmed.replace(/[._]+$/g, "").replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim()
  const exact = criteria.recommendationCategories.find((item) => item.id.toLowerCase() === cleaned || item.id.replace(/-/g, " ") === cleaned || item.label.toLowerCase() === trimmed)
  if (exact) return exact.id
  const synonyms: Record<string, string> = {
    minor: "revise",
    "minor revision": "revise",
    "minor revisions": "revise",
    "needs revision": "revise",
    major: "major-revision",
    "major revision": "major-revision",
    "major revisions": "major-revision",
    reject: "not-ready",
    rejected: "not-ready",
    rejection: "not-ready",
    "not ready": "not-ready",
    accepted: "accept",
    sound: "accept",
    "accept sound": "accept",
  }
  const alias = synonyms[cleaned]
  if (alias && criteria.recommendationCategories.some((item) => item.id === alias)) return alias
  const hits = criteria.recommendationCategories.filter((item) => new RegExp(`\\b${item.id.replace("-", "[- ]")}\\b`, "i").test(cleaned))
  return hits.length === 1 ? hits[0].id : ""
}

export function validateReport(input: unknown, criteria: CriteriaSet): { ok: true; report: ReviewReport } | { ok: false; errors: string[] } {
  const errors: string[] = []
  if (!isRecord(input)) return { ok: false, errors: ["The model output was not a JSON object."] }
  const summary = clip(input.summary, 4000)
  if (summary.length < 40) errors.push("summary must be at least 40 characters.")

  const scoresRaw = Array.isArray(input.scores) ? input.scores : []
  const scores = criteria.criteria.map((criterion) => {
    const bonus = isBonusCriterion(criterion.id)
    const found = scoresRaw.find((item) => isRecord(item) && criterionKey(clip(item.criterionId ?? item.id, 80), criteria) === criterion.id)
    if (!isRecord(found)) {
      if (!bonus) errors.push(`Missing score for ${criterion.id}.`)
      return null
    }
    const score = Number(found.score)
    if (!Number.isInteger(score) || score < criteria.scale.min || score > criteria.scale.max) {
      if (bonus) return null
      errors.push(`${criterion.id} score must be an integer from ${criteria.scale.min} to ${criteria.scale.max}.`)
    }
    const rationale = clip(found.rationale ?? found.reason, 2000)
    const citations = citationsFrom(found.citations ?? found.quotes, [], criterion.id)
    const uncited = !bonus && citations.length === 0
    const confidenceRaw = clip(found.confidence, 16).toLowerCase()
    const confidence = confidenceRaw === "low" || confidenceRaw === "med" || confidenceRaw === "medium" || confidenceRaw === "high" ? confidenceRaw : ""
    const normalizedConfidence: Confidence | undefined =
      confidence === "high" ? "high" : confidence === "medium" || confidence === "med" ? "medium" : confidence === "low" ? "low" : undefined
    if (bonus && (!Number.isInteger(score) || score < criteria.scale.min || score > criteria.scale.max)) return null
    return {
      criterionId: criterion.id,
      score,
      rationale: rationale || (bonus ? "Bonus score. Not counted in the overall." : "No rationale was given."),
      citations,
      confidence: normalizedConfidence ?? (criteria.reportSchema === "0.2" ? "medium" : undefined),
      ...(uncited ? { uncited: true } : {}),
    }
  })

  const recommendation = recommendationId(clip(input.recommendation, 160), criteria)
  if (!recommendation) errors.push(`recommendation must be one of: ${criteria.recommendationCategories.map((item) => item.id).join(", ")}.`)

  const strengths = stringArray(input.strengths, 6, 400)
  const questions = stringArray(input.questionsForAuthors ?? input.questions, 6, 400)
  const nextSteps = stringArray(input.suggestedNextSteps ?? input.nextSteps, 6, 400)
  const minorIssues = stringArray(input.minorIssues ?? input.minor_issues, 8, 400)
  if (strengths.length === 0) errors.push("Add at least one strength.")
  if (questions.length === 0) errors.push("Add at least one question for the authors.")
  if (nextSteps.length === 0) errors.push("Add at least one suggested next step.")

  const majorRaw = Array.isArray(input.majorIssues) ? input.majorIssues : Array.isArray(input.major_issues) ? input.major_issues : []
  const known = new Set(criteria.criteria.map((item) => item.id))
  const majorIssues: MajorIssue[] = majorRaw.slice(0, 6).flatMap((item) => {
    if (typeof item === "string") {
      return [{ criterionId: criteria.criteria[0]?.id ?? "clarity", claim: item.slice(0, 500), quotedPassage: "", reason: item.slice(0, 800) }]
    }
    if (!isRecord(item)) return []
    const criterionId = criterionKey(clip(item.criterionId ?? item.criterion, 80), criteria)
    if (clip(item.criterionId ?? item.criterion, 80) && !known.has(criterionId)) errors.push(`Unknown criterion on a major issue: ${criterionId}.`)
    const claim = clip(item.claim ?? item.summary ?? item.issue, 500)
    if (!claim) return []
    return [
      {
        criterionId: known.has(criterionId) ? criterionId : criteria.criteria[0]?.id ?? "clarity",
        claim,
        quotedPassage: clip(item.quotedPassage ?? item.quote ?? "", 500),
        reason: clip(item.reason ?? item.why ?? claim, 800),
      },
    ]
  })

  const includeValue = criteria.criteria.some((criterion) => criterion.id === "estimated-value")
  const v2 = criteria.reportSchema === "0.2" ? readV2(input, errors, includeValue) : {}
  const blocked = scores.some((score, index) => score === null && !isBonusCriterion(criteria.criteria[index]?.id ?? ""))
  if (errors.length || blocked) return { ok: false, errors }
  const ready = scores.filter((score): score is NonNullable<typeof score> => score !== null)
  const v2Physics = v2.physics
  const overall = overallFor(ready, criteria, v2Physics)
  const idea = ideaFor(ready, criteria)
  const physicsScore = ready.find((score) => score.criterionId === "physics")?.score
  const lawBreak = criteria.aggregation ? unaccountedLawBreak(v2Physics, physicsScore) : null
  if (overall === null || idea === null) return { ok: false, errors: ["Could not weight the scores."] }
  const statedRaw = Number(input.overallScore)
  const airFeedback = parseAirFeedback(input.air_feedback ?? input.airFeedback)
  const check = describeScoring({
    scores: ready,
    statedOverall: Number.isFinite(statedRaw) ? statedRaw : null,
    recommendation,
    criteria,
    physics: v2Physics,
  })
  return {
    ok: true,
    report: {
      summary,
      scores: ready.map((score) => ({ ...score, score: clamp(score.score, criteria.scale.min, criteria.scale.max) })),
      overallScore: overall,
      statedOverall: Number.isFinite(statedRaw) ? statedRaw : null,
      ideaScore: idea,
      recommendation,
      scale: check.scale,
      scoringCheck: check.scoringCheck,
      strengths,
      majorIssues,
      minorIssues,
      questionsForAuthors: questions,
      suggestedNextSteps: nextSteps,
      ...(airFeedback ? { airFeedback } : {}),
      ...v2,
      ...(lawBreak ? { lawBreak } : {}),
    },
  }
}

const ontologyClasses = new Set(["physical-testable", "physical-not-yet-testable", "logical-mathematical", "metaphysical-philosophical"])
const physicsClasses = new Set(["CONSISTENT", "EXTENDS", "CHALLENGES"])
const goalLevels = new Set(["none", "indirect", "partial", "direct"])

function rangeFrom(value: unknown, fallbackUnit: string): ValueRange {
  const record = isRecord(value) ? value : {}
  return {
    low: clip(record.low, 80) || "not estimated",
    central: clip(record.central, 80) || "not estimated",
    high: clip(record.high, 80) || "not estimated",
    unit: clip(record.unit, 40) || fallbackUnit,
    ...(clip(record.basis, 80) ? { basis: clip(record.basis, 80) } : {}),
  }
}

function normaliseOntology(raw: string): { value: OntologyClass; assumed: boolean } {
  const text = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim()
  if (!text) return { value: "logical-mathematical", assumed: true }
  if (/not yet|untestable|not-yet|not yet testable/.test(text)) return { value: "physical-not-yet-testable", assumed: false }
  if (/philosoph|metaphys/.test(text)) return { value: "metaphysical-philosophical", assumed: false }
  if (/math|logic/.test(text)) return { value: "logical-mathematical", assumed: false }
  if (/physical|empiric|testable|experiment/.test(text)) return { value: "physical-testable", assumed: false }
  if (ontologyClasses.has(text)) return { value: text as OntologyClass, assumed: false }
  return { value: "logical-mathematical", assumed: true }
}

function normalisePhysicsClass(raw: string): { value: PhysicsCheck["classification"]; assumed: boolean } {
  const text = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim()
  if (!text) return { value: "CONSISTENT", assumed: true }
  if (text === "extends" || text.startsWith("extend") || text === "extension") return { value: "EXTENDS", assumed: false }
  if (text.startsWith("challenge") || text.includes("contradict")) return { value: "CHALLENGES", assumed: false }
  if (text === "consistent" || text.startsWith("consistent")) return { value: "CONSISTENT", assumed: false }
  if (physicsClasses.has(text.toUpperCase())) return { value: text.toUpperCase() as PhysicsCheck["classification"], assumed: false }
  return { value: "CONSISTENT", assumed: true }
}

function readV2(input: Record<string, unknown>, errors: string[], includeValue: boolean): Partial<ReviewReport> {
  const ontologySource = clip(input.ontologyClass, 120)
  const ontology = normaliseOntology(ontologySource)
  const fieldNotes: string[] = []
  if (ontology.assumed) fieldNotes.push(`ontologyClass "${ontologySource || "missing"}" was read as ${ontology.value}.`)
  const physicsRaw = isRecord(input.physics) ? input.physics : null
  const classSource = clip(physicsRaw?.classification, 80)
  const physicsClass = normalisePhysicsClass(classSource)
  if (physicsClass.assumed) fieldNotes.push(`physics.classification "${classSource || "missing"}" was read as ${physicsClass.value}.`)
  const clashRaw = clip(physicsRaw?.clashAccount, 20)
  const physics: PhysicsCheck = {
    classification: physicsClass.value,
    laws: stringArray(physicsRaw?.laws, 8, 120),
    howAddressed: clip(physicsRaw?.howAddressed, 800),
    contradictingQuote: clip(physicsRaw?.contradictingQuote, 500),
    ...(clashRaw === "none" || clashRaw === "accounted" ? { clashAccount: clashRaw } : {}),
  }
  physics.laws = physics.laws.filter((law) => !/^(n\/a|na|none|none used|not applicable)$/i.test(law))
  const simulationRaw = isRecord(input.simulation) ? input.simulation : null
  const reported = simulationRaw ? Number(simulationRaw.reported) : NaN
  const passed = simulationRaw ? Number(simulationRaw.passed) : NaN
  const simulation: SimulationEvidence = {
    reported: Number.isInteger(reported) ? reported : null,
    passed: Number.isInteger(passed) ? passed : null,
    methods: clip(simulationRaw?.methods, 400),
    inputsAvailable: Boolean(simulationRaw?.inputsAvailable),
  }
  if (!simulation.methods) errors.push("simulation.methods must say what was run, or that simulation does not apply.")
  const valueRaw = isRecord(input.valueEstimate) ? input.valueEstimate : null
  const valueEstimate: ValueEstimate = {
    confidence: "low",
    assumptions: stringArray(valueRaw?.assumptions, 8, 240),
    marketDisruption: clip(valueRaw?.marketDisruption, 400) || "Not estimated from the record.",
    addressableMarket: rangeFrom(valueRaw?.addressableMarket, "not estimated"),
    units: rangeFrom(valueRaw?.units, "units"),
    valuePerUnit: rangeFrom(valueRaw?.valuePerUnit, "per unit"),
    overallBenefit: rangeFrom(valueRaw?.overallBenefit, "not estimated"),
    disclaimer: "AI estimate. Not a fact and not investment advice.",
  }
  if (includeValue && valueEstimate.assumptions.length === 0) errors.push("valueEstimate.assumptions needs at least one assumption.")
  const goals: GoalAlignment[] = Array.isArray(input.goals)
    ? input.goals.flatMap((item) => {
        if (!isRecord(item)) return []
        const stated = clip(item.level, 20)
        const level = goalLevels.has(stated) ? stated : "none"
        const goalId = clip(item.goalId, 80)
        if (!goalId) return []
        return [{ goalId, level: level as GoalLevel, note: clip(item.note, 300) }]
      })
    : []
  return {
    ontologyClass: ontology.value,
    physics,
    simulation,
    ...(includeValue ? { valueEstimate } : {}),
    goals,
    ...(fieldNotes.length > 0 ? { fieldNotes } : {}),
  }
}

export function recommendationLine(criteria: CriteriaSet, id: string): string {
  return categoryLabel(criteria, id)
}
