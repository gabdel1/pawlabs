/**
 * Picks which two breeds to compare next.
 *
 * The naive version — two random breeds — produces articles nobody searches
 * for. "Chihuahua vs Great Dane" is not a decision anyone is actually weighing.
 * A comparison earns its traffic when the two breeds are genuinely
 * cross-shopped: dogs people mistake for each other, or names people mix up.
 *
 * A pair is only eligible at all if it is one of those (see `confusable`):
 * a curated look-alike pair from data/lookalike-pairs.json, or two breeds that
 * share a family name and are close in size. Everything else is refused,
 * however popular the two breeds are — popularity alone is what produced
 * "Cane Corso vs Siberian Husky".
 *
 * Eligible pairs are then scored on:
 *
 *   0. Demand      — does anyone search for either breed? Curated pairs skip
 *                    the floor (putting them on the list is that judgement);
 *                    the rest are refused below it.
 *   1. Relevance   — would someone realistically choose between these two?
 *   2. Decisiveness — do they differ enough for the article to reach a verdict?
 *   3. Popularity  — featured breeds first.
 *   4. Coverage    — breeds not yet in any comparison get a nudge, so the
 *                    section spreads out instead of orbiting the same ten dogs.
 */

import { demandFor, demandForSet, eligibleForPairing, MIN_PAIRING_DEMAND } from './search-demand'
import { isLookalikePair } from './lookalikes'

export interface PairBreed {
  id: string
  name: string
  slug: string
  petType?: string
  breedGroup?: string
  size?: string
  featured?: boolean
  weightMin?: number
  weightMax?: number
  traits?: Record<string, number>
}

export interface PairPick {
  a: PairBreed
  b: PairBreed
  score: number
  /** Human-readable justification, surfaced in the API response and logs. */
  reason: string
}

/**
 * Name tokens that signal two breeds get confused for each other. A shared one
 * is the strongest signal we have that a head-to-head is worth writing.
 */
const FAMILY_TOKENS = [
  'retriever', 'terrier', 'shepherd', 'spaniel', 'bulldog', 'poodle',
  'setter', 'hound', 'collie', 'mastiff', 'corgi', 'schnauzer',
  'pointer', 'sheepdog', 'pinscher', 'dane', 'husky', 'malamute',
  'ridgeback', 'water', 'griffon', 'coonhound', 'sennenhund', 'spitz',
]

/**
 * Family names shared by too many unlike dogs to mean anything on their own —
 * an Airedale and a Yorkshire are both terriers. A pair linked only by one of
 * these is not eligible unless it is on the curated list.
 */
const BROAD_TOKENS = new Set(['terrier', 'hound', 'spaniel', 'shepherd', 'sheepdog', 'water'])

const SIZE_ORDER = ['small', 'medium', 'large', 'giant']

/** Same inverted mapping the comparison table uses — higher is always better. */
const CRITERIA_FOR_SPREAD = [
  'energyLevel', 'trainability', 'childFriendly', 'petFriendly',
  'sheddingLevel', 'groomingNeeds', 'barkingLevel', 'adaptability',
  'watchdogAbility', 'healthRobustness', 'intelligence', 'affectionLevel',
]

function tokensOf(name: string): Set<string> {
  return new Set(
    name.toLowerCase().split(/[^a-z]+/).filter((t) => FAMILY_TOKENS.includes(t)),
  )
}

function sharedFamilyToken(a: PairBreed, b: PairBreed): string | null {
  const ta = tokensOf(a.name)
  for (const t of tokensOf(b.name)) if (ta.has(t)) return t
  return null
}

function sizeGap(a: PairBreed, b: PairBreed): number | null {
  if (!a.size || !b.size) return null
  return Math.abs(SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size))
}

/**
 * Why someone would confuse or cross-shop these two, or null if they would not.
 * This is the gate: a pair that returns null is never written.
 */
export function confusable(a: PairBreed, b: PairBreed): { curated: boolean; why: string } | null {
  if (isLookalikePair(a.slug, b.slug)) return { curated: true, why: 'commonly mistaken for, or weighed up against, each other' }
  const token = sharedFamilyToken(a, b)
  const gap = sizeGap(a, b)
  if (!token || gap === null) return null
  // A broad name is not enough even with matching size and group: it offered
  // "Belgian Sheepdog vs Old English Sheepdog". Those pairs need to be curated.
  if (BROAD_TOKENS.has(token)) return null
  if (gap <= 1) return { curated: false, why: `both are ${token}s, which people routinely confuse` }
  return null
}

function weightsOverlap(a: PairBreed, b: PairBreed): boolean {
  if (!a.weightMin || !a.weightMax || !b.weightMin || !b.weightMax) return false
  return a.weightMin <= b.weightMax && b.weightMin <= a.weightMax
}

/** How many traits these two differ on by 3+ points — a proxy for "has a verdict". */
function decisiveness(a: PairBreed, b: PairBreed): number {
  let count = 0
  for (const key of CRITERIA_FOR_SPREAD) {
    const va = a.traits?.[key]
    const vb = b.traits?.[key]
    if (typeof va === 'number' && typeof vb === 'number' && Math.abs(va - vb) >= 3) count++
  }
  return count
}

export function pairKey(aId: string | number, bId: string | number): string {
  return [String(aId), String(bId)].sort().join('|')
}

/**
 * Score one candidate pair. Returns null when the pair should never be written
 * (different species, or already covered).
 */
function scorePair(
  a: PairBreed,
  b: PairBreed,
  alreadyCompared: Set<string>,
  appearances: Map<string, number>,
): PairPick | null {
  if (alreadyCompared.has(pairKey(a.id, b.id))) return null
  // Cross-species comparisons are a different article entirely.
  if (a.petType && b.petType && a.petType !== b.petType) return null

  // The gate: only dogs people actually confuse or cross-shop.
  const link = confusable(a, b)
  if (!link) return null

  // Demand floor. A hard refusal, not a penalty: no amount of trait spread
  // makes a pairing worth writing if nobody is weighing up these two dogs.
  // Both breeds must clear the bar individually — allowing one popular breed
  // to carry an obscure one is what produced six near-identical
  // "X vs Y vs Airedale Terrier" articles. Curated pairs are exempt: "Beagle
  // vs Harrier" is searched because the Harrier is the obscure one.
  const demand = demandForSet([a.slug, b.slug])
  if (!link.curated) {
    if (!eligibleForPairing(a.slug) || !eligibleForPairing(b.slug)) return null
    if (demand < MIN_PAIRING_DEMAND) return null
  }

  const why: string[] = [link.why]
  let score = link.curated ? 20 : 0

  // Demand dominates the ranking, so the well-searched pairings get written
  // first and the marginal ones sit at the back of the queue where a later
  // Search Console import can promote or drop them.
  score += demand / 5
  const known = [a, b].filter((x) => demandFor(x.slug) >= 45).map((x) => x.name)
  if (known.length === 2) why.push('both breeds draw real search interest')
  else if (known.length === 1) why.push(`${known[0]} draws real search interest`)

  if (link.curated && sharedFamilyToken(a, b)) score += 6
  else if (!link.curated) score += 6

  if (a.breedGroup && a.breedGroup === b.breedGroup) {
    score += 3
    why.push(`same breed group (${a.breedGroup})`)
  }

  if (a.size && a.size === b.size) {
    score += 2
    why.push(`both ${a.size}`)
  } else if (a.size && b.size) {
    // Adjacent size bands are still a plausible choice; two bands apart is not.
    const gap = Math.abs(SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size))
    if (gap === 1) score += 1
    else if (gap >= 2) score -= 4
  }

  if (weightsOverlap(a, b)) {
    score += 2
    why.push('overlapping weight ranges')
  }

  const spread = decisiveness(a, b)
  score += spread
  if (spread >= 5) why.push(`they differ sharply on ${spread} traits`)
  else if (spread <= 1) why.push('very similar temperaments')

  if (a.featured) score += 2
  if (b.featured) score += 2
  if (a.featured && b.featured) why.push('both featured breeds')

  // Spread coverage: each existing appearance makes a breed slightly less urgent.
  score -= (appearances.get(String(a.id)) ?? 0) * 2
  score -= (appearances.get(String(b.id)) ?? 0) * 2

  return {
    a,
    b,
    score,
    reason: why.length ? why.join('; ') : 'best remaining pairing by trait spread',
  }
}

/**
 * Rank every uncompared pair. Returns the strongest first.
 *
 * With ~200 breeds this is ~20k comparisons of cheap arithmetic — a few
 * milliseconds, so there is no need to be clever about the search itself.
 */
export function rankPairs(
  breeds: PairBreed[],
  comparedPairs: Set<string>,
  appearances: Map<string, number>,
  limit = 10,
): PairPick[] {
  const picks: PairPick[] = []

  for (let i = 0; i < breeds.length; i++) {
    for (let j = i + 1; j < breeds.length; j++) {
      const pick = scorePair(breeds[i], breeds[j], comparedPairs, appearances)
      if (pick) picks.push(pick)
    }
  }

  picks.sort(
    (x, y) => y.score - x.score || `${x.a.name}${x.b.name}`.localeCompare(`${y.a.name}${y.b.name}`),
  )
  return picks.slice(0, limit)
}
