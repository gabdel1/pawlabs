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

/**
 * Not in the download: child-friendliness is a direct conversion of the
 * American Kennel Club's rating, so it is not ours to license for reuse.
 */
export const NOT_IN_CSV = new Set(['childFriendly']);
export const CSV_TRAITS = SHOWN_TRAITS.filter((t) => !NOT_IN_CSV.has(t.key));

export function scoresCsv(breeds: ScoredBreed[], site = 'https://pawlabs.org'): string {
  const header = ['breed', 'slug', 'profile_url', 'breed_group', 'size', ...CSV_TRAITS.map((t) => column(t.key))];
  const rows = [...breeds]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((b) => [
      b.name,
      b.slug,
      `${site}/breeds/${b.slug}`,
      b.breedGroup ?? '',
      b.size ?? '',
      ...CSV_TRAITS.map((t) => t.value(b.traits) ?? ''),
    ]);
  return [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n';
}

/** A build that silently got no breeds would publish an empty dataset. */
export function assertFullDataset(breeds: unknown[]): void {
  if (breeds.length < 150) {
    throw new Error(`trait data: only ${breeds.length} breeds loaded — refusing to publish a partial dataset`);
  }
}

/**
 * One page per trait with every breed ranked: /data/breed-trait-rankings/<slug>.
 *
 * The overview shows ten at each end and then "27 more breeds also score
 * 9/10"; these pages are where the other 27 are. Titles are the question the
 * list answers, and say whose score it is — "smartest" here means highest on
 * our intelligence score, not a claim about a study.
 */
export interface TraitPage {
  key: string;
  slug: string;
  /** H1 and link text. */
  title: string;
  /** How the top of the list is described in a sentence: "the most affectionate". */
  superlative: string;
}

export const TRAIT_PAGES: TraitPage[] = [
  { key: 'affectionLevel', slug: 'affection-level', title: 'Most affectionate dog breeds, ranked', superlative: 'the most affectionate' },
  { key: 'childFriendly', slug: 'child-friendly', title: 'Best dog breeds with children, ranked', superlative: 'the best with children' },
  { key: 'petFriendly', slug: 'pet-friendly', title: 'Dog breeds that get along with other pets, ranked', superlative: 'the easiest with other pets' },
  { key: 'strangerFriendly', slug: 'stranger-friendly', title: 'Friendliest dog breeds with strangers, ranked', superlative: 'the friendliest with strangers' },
  { key: 'trainability', slug: 'trainability', title: 'Easiest dog breeds to train, ranked', superlative: 'the easiest to train' },
  { key: 'energyLevel', slug: 'energy-level', title: 'Highest- and lowest-energy dog breeds, ranked', superlative: 'the highest-energy' },
  { key: 'easyGrooming', slug: 'easy-grooming', title: 'Dog breeds that need the least grooming, ranked', superlative: 'the easiest to groom' },
  { key: 'lowShedding', slug: 'low-shedding', title: 'Dog breeds that shed the least, ranked', superlative: 'the lightest shedders' },
  { key: 'barkingLevel', slug: 'barking-level', title: 'Dog breeds that bark the most and the least, ranked', superlative: 'the most vocal' },
  { key: 'intelligence', slug: 'intelligence', title: 'Smartest dog breeds by intelligence score, ranked', superlative: 'the quickest learners' },
  { key: 'playfulness', slug: 'playfulness', title: 'Most playful dog breeds, ranked', superlative: 'the most playful' },
  { key: 'watchdogAbility', slug: 'watchdog-ability', title: 'Best watchdog breeds, ranked', superlative: 'the most alert watchdogs' },
  { key: 'adaptability', slug: 'adaptability', title: 'Most adaptable dog breeds, ranked', superlative: 'the most adaptable' },
  { key: 'healthRobustness', slug: 'health-robustness', title: 'Healthiest dog breeds by inherited-health score, ranked', superlative: 'the most robust' },
];

export const traitPageFor = (key: string) => TRAIT_PAGES.find((p) => p.key === key);

export interface FullRankedEntry extends RankedEntry {
  breedGroup?: string;
  size?: string;
}

/** Every scored breed for one shown trait, highest first, ties sharing a rank. */
export function fullRanking(breeds: ScoredBreed[], key: string): FullRankedEntry[] {
  const trait = SHOWN_TRAITS.find((t) => t.key === key);
  if (!trait) throw new Error(`unknown trait "${key}"`);
  const entries = breeds
    .map((b) => ({ name: b.name, slug: b.slug, breedGroup: b.breedGroup, size: b.size, score: trait.value(b.traits) }))
    .filter((e): e is typeof e & { score: number } => e.score !== undefined)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const count = new Map<number, number>();
  for (const e of entries) count.set(e.score, (count.get(e.score) ?? 0) + 1);
  return entries.map((e) => ({
    ...e,
    rank: 1 + entries.filter((o) => o.score > e.score).length,
    tied: (count.get(e.score) ?? 0) > 1,
  }));
}

/**
 * Where one breed stands on each trait among every scored breed.
 *
 * Counts, not a rank: on a 1–10 scale dozens of breeds share a score, so
 * "ranked 14th" would mostly be alphabetical order. "Higher than 150 of the
 * other 200" is what the data actually says.
 */
export interface TraitStanding {
  key: string;
  label: string;
  score: number;
  /** Other breeds with a higher score, the same score, a lower score. */
  higher: number;
  same: number;
  lower: number;
  /** Other breeds scored on this trait (the breed itself excluded). */
  others: number;
  page?: TraitPage;
}

export function breedStandings(breed: ScoredBreed, breeds: ScoredBreed[]): TraitStanding[] {
  const out: TraitStanding[] = [];
  for (const trait of SHOWN_TRAITS) {
    const score = trait.value(breed.traits);
    if (score === undefined) continue;
    const others = breeds
      .filter((b) => b.slug !== breed.slug)
      .map((b) => trait.value(b.traits))
      .filter((v): v is number => v !== undefined);
    out.push({
      key: trait.key,
      label: trait.label,
      score,
      higher: others.filter((v) => v > score).length,
      same: others.filter((v) => v === score).length,
      lower: others.filter((v) => v < score).length,
      others: others.length,
      page: traitPageFor(trait.key),
    });
  }
  return out;
}

/**
 * The traits on which a breed is furthest from the middle of the pack: up to
 * `size` where it outscores the most breeds, and up to `size` where the most
 * breeds outscore it. A trait only counts as a standout if the breed beats (or
 * trails) at least half of the others, so an average breed gets a short list
 * rather than a padded one.
 */
export function standoutStandings(standings: TraitStanding[], size = 3) {
  const half = (s: TraitStanding) => s.others / 2;
  const high = standings
    .filter((s) => s.lower >= half(s))
    .sort((a, b) => b.lower - a.lower || a.higher - b.higher || a.label.localeCompare(b.label))
    .slice(0, size);
  const low = standings
    .filter((s) => s.higher >= half(s) && !high.includes(s))
    .sort((a, b) => b.higher - a.higher || a.lower - b.lower || a.label.localeCompare(b.label))
    .slice(0, size);
  return { high, low };
}
