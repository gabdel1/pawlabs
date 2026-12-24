/**
 * Breeds with a shareable noise card: /noise-fear/<id>, its preview image and
 * its Pinterest pin. Used by the pages, the picker on the two noise guides and
 * scripts/generate-noise-cards.ts.
 */
import fireworks from '../data/firework-fear.json';
import thunder from '../data/thunder-fear.json';

export interface FearRow {
  name: string;
  slug: string | null;
  dogs: number;
  often: number;
  pct: number;
  low: number;
  high: number;
  mark: string;
}

/**
 * Left out because the breed photo shows a different dog: the Collie photo is a
 * Rough Collie, the Dachshund a smooth one, and the Akita the Japanese type.
 */
const PHOTO_MISMATCH = new Set(['Smooth Collie', 'Dachshund, wirehaired', 'American Akita']);

export interface NoiseCard {
  id: string;
  name: string;
  /** Breed profile. */
  slug: string;
  dogs: number;
  fireworks: FearRow;
  thunder: FearRow;
}

export const cardId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const thunderByName = new Map((thunder.breeds as FearRow[]).map((b) => [b.name, b]));

export const NOISE_CARDS: NoiseCard[] = (fireworks.breeds as FearRow[]).flatMap((f) => {
  const t = thunderByName.get(f.name);
  if (!f.slug || !t || PHOTO_MISMATCH.has(f.name)) return [];
  return [{ id: cardId(f.name), name: f.name, slug: f.slug, dogs: f.dogs, fireworks: f, thunder: t }];
});

export const NOISE_AVERAGE = { fireworks: fireworks.allDogs.pct, thunder: thunder.allDogs.pct };

/** Whole percent from the counts: rounding the stored one-decimal figure again can be a point out. */
export const wholePct = (row: { often: number; dogs: number }) => Math.round((100 * row.often) / row.dogs);

export interface NoiseResult {
  name: string;
  fireworks: FearRow;
  thunder: FearRow;
  /** Set when the breed or variety has a shareable picture. */
  cardId?: string;
}

const cardByName = new Map(NOISE_CARDS.map((c) => [c.name, c.id]));

/** Survey results for one breed profile: one entry, or one per variety. */
export function noiseResultsFor(slug: string): NoiseResult[] {
  return (fireworks.breeds as FearRow[]).flatMap((f) => {
    const t = thunderByName.get(f.name);
    return f.slug === slug && t ? [{ name: f.name, fireworks: f, thunder: t, cardId: cardByName.get(f.name) }] : [];
  });
}

const cell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

/** One of the two tables as a CSV file. */
export function fearCsv(breeds: FearRow[]): string {
  return [
    ['breed', 'dogs_surveyed', 'often_afraid', 'percent_often_afraid', 'range_low_percent', 'range_high_percent', 'against_average'],
    ...breeds.map((b) => [b.name, b.dogs, b.often, b.pct.toFixed(1), b.low, b.high, b.mark]),
  ].map((r) => r.map(cell).join(',')).join('\n') + '\n';
}
