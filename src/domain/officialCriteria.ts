import rawV01 from "../../criteria/air-v0.1.json" with { type: "json" }
import rawV02 from "../../criteria/air-v0.2.json" with { type: "json" }
import rawV021 from "../../criteria/air-v0.2.1.json" with { type: "json" }
import { parseCriteria } from "./criteria.ts"
import type { CriteriaSet } from "./types.ts"

function load(raw: unknown, label: string): CriteriaSet {
  const parsed = parseCriteria(raw)
  if (!parsed.ok) throw new Error(`${label} is invalid:\n${parsed.errors.join("\n")}`)
  return parsed.criteria
}

/** AIR v0.1 stays valid for readings already stored. */
export const airCriteriaV01: CriteriaSet = load(rawV01, "AIR v0.1")
/** AIR v0.2.0 stays valid for readings already stored. Do not re-score them on 0.2.1. */
export const airCriteriaV02: CriteriaSet = load(rawV02, "AIR v0.2.0")
/** Default for new readings. */
export const airCriteriaV021: CriteriaSet = load(rawV021, "AIR v0.2.1")
export const officialCriteria: CriteriaSet = airCriteriaV021

/** The criteria file a stored reading was scored with. Unknown versions use the current default. */
export function criteriaByVersion(version: string): CriteriaSet {
  if (version.startsWith("0.1")) return airCriteriaV01
  if (version === "0.2.0" || version === "0.2") return airCriteriaV02
  if (version.startsWith("0.2.1")) return airCriteriaV021
  return officialCriteria
}
