/**
 * Breeds people mistake for each other, or routinely weigh up side by side.
 *
 * Read from data/lookalike-pairs.json, a hand-curated list. The demand scores
 * the pair picker used on their own are coarse seed data, and ranking by them
 * produced "Cane Corso vs Siberian Husky" and "Komondor vs Rottweiler" — two
 * well-known dogs nobody is choosing between. The comparisons that do earn
 * searches are the confusable ones: German Wirehaired vs Shorthaired Pointer,
 * Cairn vs Yorkshire Terrier, Cardigan vs Pembroke Corgi.
 */

import fs from 'node:fs'
import path from 'node:path'

const CANDIDATE_PATHS = [
  path.resolve(process.cwd(), '../data/lookalike-pairs.json'),
  path.resolve(process.cwd(), 'data/lookalike-pairs.json'),
]

let cached: Set<string> | null = null

const key = (a: string, b: string) => [a, b].sort().join('|')

function load(): Set<string> {
  if (cached) return cached
  cached = new Set()
  for (const file of CANDIDATE_PATHS) {
    try {
      if (!fs.existsSync(file)) continue
      const pairs = (JSON.parse(fs.readFileSync(file, 'utf-8')).pairs ?? []) as [string, string][]
      for (const [a, b] of pairs) cached.add(key(a, b))
      return cached
    } catch (e) {
      console.warn(`[lookalikes] could not read ${file}:`, e)
    }
  }
  console.warn('[lookalikes] data/lookalike-pairs.json not found — no curated pairs')
  return cached
}

/** True when the two breed slugs are a curated look-alike pair. */
export function isLookalikePair(slugA: string, slugB: string): boolean {
  return load().has(key(slugA, slugB))
}

export function lookalikePairCount(): number {
  return load().size
}
