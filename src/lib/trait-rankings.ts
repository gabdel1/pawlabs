/**
 * Trait rankings and the downloadable scores, built from the same breed
 * records as the profile pages so the two cannot disagree.
 *
 * Used by /data/breed-trait-rankings and /data/breed-trait-scores.csv.
 */

import { TRAIT_LABELS } from './traits';

export type TraitKey = keyof typeof TRAIT_LABELS;

/** Profile-page order. */
export const TRAIT_KEYS = Object.keys(TRAIT_LABELS) as TraitKey[];

/**
 * The breed profiles show two traits flipped so that higher reads as easier:
 * grooming as "Easy Grooming" and shedding as "Low Shedding", each 11 minus the
 * stored score (INVERTED_TRAITS in src/pages/breeds/[slug].astro). The
 * rankings and the CSV present them the same way, so a score here is the
 * number a reader sees on the profile.
 */
const SHOWN_INVERTED: Record<string, { key: string; label: string }> = {
  groomingNeeds: { key: 'easyGrooming', label: 'Easy Grooming' },
  sheddingLevel: { key: 'lowShedding', label: 'Low Shedding' },
};

export interface ShownTrait {
  /** Key as shown (easyGrooming, lowShedding, or the stored key). */
  key: string;
  label: string;
  value: (traits: Partial<Record<string, number>> | undefined) => number | undefined;
}

export const SHOWN_TRAITS: ShownTrait[] = TRAIT_KEYS.map((stored) => {
  const flipped = SHOWN_INVERTED[stored];
  return {
    key: flipped?.key ?? stored,
    label: flipped?.label ?? TRAIT_LABELS[stored],
    value: (traits) => {
      const v = traits?.[stored];
      if (typeof v !== 'number') return undefined;
      return flipped ? 11 - v : v;
    },
  };
});

/**
 * What a high score means. Several traits are "more of something", which is
 * not the same as better — a 10 for shedding is a lot of hair — so the
 * direction is spelled out rather than implied by a "top 10".
 */
export const TRAIT_MEANING: Record<string, string> = {
  affectionLevel: 'High scores seek closeness and physical affection with their family.',
  childFriendly: 'High scores are typically patient and comfortable with children.',
  petFriendly: 'High scores typically live easily alongside other dogs and pets.',
  strangerFriendly: 'High scores are open with people they do not know; low scores are reserved.',
  trainability: 'High scores learn readily and respond well to training.',
  energyLevel: 'High scores need a lot of daily exercise; low scores are content with little.',
  easyGrooming: 'High scores need little coat care; low scores need regular brushing, trimming or professional grooming.',
  lowShedding: 'High scores shed little hair; low scores shed a lot. (Low shedding is not the same as hypoallergenic.)',
  barkingLevel: 'High scores are vocal. Higher means more barking.',
  intelligence: 'High scores pick up new tasks and problems quickly.',
  playfulness: 'High scores stay keen on play, often well into adulthood.',
  watchdogAbility: 'High scores are alert to the unusual and quick to raise the alarm.',
  adaptability: 'High scores cope well with change in home, routine and climate.',
  healthRobustness: 'High scores have fewer serious inherited health problems.',
};

export interface ScoredBreed {
  name: string;
  slug: string;
  breedGroup?: string;
  size?: string;
  traits?: Partial<Record<string, number>>;
}

export interface RankedEntry {
  name: string;
  slug: string;
  score: number;
  /** Competition rank: tied breeds share it ("=3"). */
  rank: number;
  tied: boolean;
}

export interface TraitRanking {
  key: string;
  label: string;
  meaning: string;
  highest: RankedEntry[];
  lowest: RankedEntry[];
  /** Breeds sharing the 10th entry's score that did not fit in the list. */
  highestTiesBeyond: number;
  lowestTiesBeyond: number;
  scored: number;
}

function rankList(entries: { name: string; slug: string; score: number }[], direction: 1 | -1, size: number) {
  // Ties are common on a 1–10 scale; alphabetical within a score keeps the
  // order stable and says nothing about one tied breed beating another.
  const sorted = [...entries].sort((a, b) => direction * (b.score - a.score) || a.name.localeCompare(b.name));
  const count = new Map<number, number>();
  for (const e of sorted) count.set(e.score, (count.get(e.score) ?? 0) + 1);
  const ranked = sorted.map((e) => ({
    ...e,
    rank: 1 + sorted.filter((o) => direction * (o.score - e.score) > 0).length,
    tied: (count.get(e.score) ?? 0) > 1,
  }));
  const shown = ranked.slice(0, size);
  const cutoff = shown.at(-1)?.score;
  const beyond = cutoff === undefined ? 0 : ranked.slice(size).filter((e) => e.score === cutoff).length;
  return { shown, beyond };
}

export function rankTraits(breeds: ScoredBreed[], size = 10): TraitRanking[] {
  return SHOWN_TRAITS.map((trait) => {
    const entries = breeds
      .map((b) => ({ name: b.name, slug: b.slug, score: trait.value(b.traits) }))
      .filter((e): e is { name: string; slug: string; score: number } => e.score !== undefined);
    const high = rankList(entries, 1, size);
    const low = rankList(entries, -1, size);
    return {
      key: trait.key,
      label: trait.label,
      meaning: TRAIT_MEANING[trait.key] ?? '',
      highest: high.shown,
      lowest: low.shown,
      highestTiesBeyond: high.beyond,
      lowestTiesBeyond: low.beyond,
      scored: entries.length,
    };
  });
}

const csvCell = (v: unknown) => {
  const s = v === undefined || v === null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** snake_case column names, so the file opens cleanly in any tool. */
const column = (key: string) => key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

export function scoresCsv(breeds: ScoredBreed[], site = 'https://pawlabs.org'): string {
  const header = ['breed', 'slug', 'profile_url', 'breed_group', 'size', ...SHOWN_TRAITS.map((t) => column(t.key))];
  const rows = [...breeds]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((b) => [
      b.name,
      b.slug,
      `${site}/breeds/${b.slug}`,
      b.breedGroup ?? '',
      b.size ?? '',
      ...SHOWN_TRAITS.map((t) => t.value(b.traits) ?? ''),
    ]);
  return [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n';
}

/** A build that silently got no breeds would publish an empty dataset. */
export function assertFullDataset(breeds: unknown[]): void {
  if (breeds.length < 150) {
    throw new Error(`trait data: only ${breeds.length} breeds loaded — refusing to publish a partial dataset`);
  }
}
