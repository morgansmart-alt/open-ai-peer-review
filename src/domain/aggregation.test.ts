import { describe, expect, it } from "vitest"
import { ideaFor, overallFor, unaccountedLawBreak, weightedMean } from "./criteria.ts"
import { airCriteriaV02, airCriteriaV021, criteriaByVersion, officialCriteria } from "./officialCriteria.ts"
import { applyCriterionProfile } from "./profiles.ts"
import { criteriaForReview } from "./scoring.ts"
import { reviewSystemPrompt, reviewUserPrompt } from "../services/prompts.ts"
import { rescorePrompt } from "../services/webChat/defence.ts"
import type { PhysicsCheck, StoredReview } from "./types.ts"
import type { ZenodoRecord } from "../services/zenodo.ts"

const morgan = {
  impact: 55,
  feasibility: 48,
  "world-class": 58,
  testability: 72,
  simulation: 62,
  physics: 70,
  "estimated-value": 25,
  "global-goals": 40,
  clarity: 65,
  consistency: 68,
  "evidence-labelling": 82,
  availability: 70,
  limitations: 78,
}

/** Re-read that stops discounting scale criteria for being unmeasured. Rigour scores stay. */
const reread = {
  ...morgan,
  impact: 72,
  feasibility: 60,
  "world-class": 70,
  testability: 86,
  "estimated-value": 68,
  "proof-status": 12,
}

function rows(scores: Record<string, number>) {
  return Object.entries(scores).map(([criterionId, score]) => ({ criterionId, score }))
}

function physics(partial: Partial<PhysicsCheck> & Pick<PhysicsCheck, "classification">): PhysicsCheck {
  return { laws: [], howAddressed: "", ...partial }
}

describe("AIR v0.2.1 aggregation", () => {
  it("keeps a stored 0.2.0 review on the old weighted mean", () => {
    const scores = rows(morgan)
    expect(weightedMean(scores, airCriteriaV02)).toBe(60.94)
    expect(overallFor(scores, airCriteriaV02)).toBe(60.94)
    const stored = {
      criteriaVersion: "0.2.0",
      criterionProfile: "device",
      customCriteria: false,
      report: { scores, overallScore: 60.94, physics: physics({ classification: "CONSISTENT", laws: ["conservation of energy"] }) },
    } as StoredReview
    expect(criteriaForReview(stored).version).toBe("0.2.0")
    expect(criteriaForReview(stored).aggregation).toBeUndefined()
    expect(criteriaByVersion("0.2.0")).toBe(airCriteriaV02)
    expect(criteriaByVersion("0.2.1").version).toBe("0.2.1")
    expect(officialCriteria.version).toBe("0.2.1")
  })

  it("recomputes Morgan's re-read as quality capped at 95 plus at most 5 proof points", () => {
    const scores = rows(reread)
    const detail = overallFor(scores, airCriteriaV021)
    expect(detail).toBe(71.72)
    expect(detail).toBeGreaterThan(70)
    expect(detail).toBeLessThan(72)
    const idea = ideaFor(scores, airCriteriaV021)
    expect(idea).toBeCloseTo((1.4 * 72 + 1 * 70) / 2.4, 2)
    expect(idea).not.toBe(detail)
  })

  it("does not treat an extension of understanding as a law-break", () => {
    const check = physics({
      classification: "EXTENDS",
      laws: ["conservation of energy"],
      contradictingQuote: "The rotor returns more work than the heat put in.",
      clashAccount: "none",
      howAddressed: "No account is given.",
    })
    expect(unaccountedLawBreak(check, 10)).toBeNull()
    const held = rows(reread)
    expect(overallFor(held, airCriteriaV021, check)).toBe(overallFor(held, airCriteriaV021))
  })

  it("does not cap a clash the paper accounts for", () => {
    const check = physics({
      classification: "CHALLENGES",
      laws: ["second law of thermodynamics"],
      contradictingQuote: "Entropy falls in the closed cycle.",
      clashAccount: "accounted",
      howAddressed: "The boundary is an open heat reservoir named in section 3.",
    })
    expect(unaccountedLawBreak(check, 15)).toBeNull()
  })

  it("caps an unaccounted break of a named law and keeps the quote", () => {
    const quote = "The closed cycle produces net work with no heat input."
    const check = physics({
      classification: "CHALLENGES",
      laws: ["first law of thermodynamics"],
      contradictingQuote: quote,
      clashAccount: "none",
      howAddressed: "The paper gives no mechanism, boundary, or reconciling argument.",
    })
    const flag = unaccountedLawBreak(check, 20)
    expect(flag).toEqual({ law: "first law of thermodynamics", quote })
    const broken = rows({ ...reread, physics: 20 })
    expect(overallFor(broken, airCriteriaV021)).toBeGreaterThan(50)
    expect(overallFor(broken, airCriteriaV021, check)).toBe(50)
    expect(unaccountedLawBreak({ ...check, classification: "CONSISTENT" }, 10)).toBeNull()
  })

  it("does not trigger when the contradicting quote is missing", () => {
    const check = physics({
      classification: "CHALLENGES",
      laws: ["first law of thermodynamics"],
      contradictingQuote: "  ",
      clashAccount: "none",
    })
    expect(unaccountedLawBreak(check, 10)).toBeNull()
    expect(unaccountedLawBreak({ ...check, contradictingQuote: "A real quote.", laws: [] }, 10)).toBeNull()
    expect(unaccountedLawBreak({ ...check, contradictingQuote: "A real quote." }, 21)).toBeNull()
  })

  it("tells the reviewer that an extension is not a law-break and that proof is the last 5 points", () => {
    const system = reviewSystemPrompt(airCriteriaV021)
    expect(system).toContain("Possible is not proven, and unproven is not wrong")
    expect(system).toContain("EXTENDS never triggers a law-break ceiling")
    expect(system).toContain("capped at 95, plus up to 5 points for proof-status")
    expect(system).not.toContain("A TRL 1")
    const record = { title: "T", doi: "", recordVersion: "", publicationDate: "", license: "", keywords: [], description: "", files: [] } as unknown as ZenodoRecord
    const compact = reviewUserPrompt(record, airCriteriaV021, "paper", [], { compact: true })
    expect(compact).toContain("scored as if the claims held")
    expect(compact).toContain("70–80")
    expect(compact).toContain("90–100")
    expect(compact).not.toContain("a 90 is rare")
    expect(compact).toContain("contradictingQuote")
    expect(rescorePrompt(airCriteriaV021)).toContain("AIR v0.2.1")
    expect(rescorePrompt(airCriteriaV021)).toContain("unproven outside proof-status")
  })

  it("keeps proof-status on every non-device profile", () => {
    for (const id of ["theory", "data", "roadmap", "empirical"] as const) {
      const applied = applyCriterionProfile(airCriteriaV021, id)
      expect(applied.criteria.some((criterion) => criterion.id === "proof-status")).toBe(true)
      expect(applied.criteria.some((criterion) => criterion.id === "estimated-value")).toBe(false)
    }
  })
})
