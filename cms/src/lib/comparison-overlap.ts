/**
 * When two comparison pages are the same page.
 *
 * The generator published near-duplicates when the planner crossed an angle
 * with a breed group: "runners::hound" produced best-hounds-for-runners-hikers
 * a month after best-dogs-for-runners-and-hikers, with most of the same dogs.
 * The angle bookkeeping saw two different angles. A reader, or Google, sees
 * one topic twice.
 *
 * These measures look at what the reader sees instead — which breeds, and what
 * the slug and title say the page is about. scripts/audit-comparison-overlap.ts
 * uses them to report existing pairs; the generator uses them to refuse new
 * ones. cms/src/lib/comparison-overlap.ts is a byte-for-byte copy (the CMS
 * cannot import from here); `npm run check:first-person` fails if they differ.
 */

/** Share of the smaller lineup that also appears in the other. */
export const OVERLAP_THRESHOLD = 0.6;
/** Similarity of slug or title words, once the words every page uses are removed. */
export const TOPIC_THRESHOLD = 0.6;

/** Head-to-heads (2–3 breeds) and roundups are different kinds of page. */
export const isHeadToHead = (breeds: unknown[]) => breeds.length <= 3;

export function breedOverlap<T>(a: T[], b: T[]): { overlap: number; shared: T[] } {
  const setB = new Set(b);
  const shared = [...new Set(a)].filter((x) => setB.has(x));
  const smaller = Math.min(new Set(a).size, setB.size);
  return { overlap: smaller ? shared.length / smaller : 0, shared };
}

const STOP = new Set([
  'best', 'dog', 'dogs', 'breed', 'breeds', 'for', 'the', 'and', 'of', 'a', 'an', 'with', 'to', 'in', 'on',
  'vs', 'versus', 'comparison', 'compared', 'ranked', 'top', 'who', 'that', 'your', 'you', 'people', 'owners',
  'guide', 'which', 'what', 'is', 'are', 'pick', 'picks',
]);

/** Singularise the plural forms that appear in slugs: hounds, allergies, climates. */
const stem = (w: string) => (w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.endsWith('ss') ? w : w.replace(/s$/, ''));

export function topicWords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/-\d+$/, '') // best-dogs-for-cold-climates-2 is still cold-climates
      .replace(/\bnon[- ]/g, 'non') // non-sporting is its own group, not "sporting"
      .split(/[^a-z]+/)
      .filter((w) => w && !STOP.has(w))
      .map(stem),
  );
}

const jaccard = (a: Set<string>, b: Set<string>) => {
  const union = new Set([...a, ...b]);
  if (!union.size) return 0;
  return [...a].filter((w) => b.has(w)).length / union.size;
};

/** AKC groups as they appear in slugs and titles (after stemming). */
const GROUPS = new Set(['sporting', 'nonsporting', 'hound', 'terrier', 'toy', 'herding', 'working']);

/**
 * Word similarity, except that two pages scoped to different breed groups are
 * different topics — the "ranked for family life" series has one page per
 * group by design. A group page against an all-breeds page on the same angle
 * (best hounds for runners / best dogs for runners) is the duplicate pattern,
 * and still matches.
 */
function similarity(a: Set<string>, b: Set<string>): number {
  const groupsA = [...a].filter((w) => GROUPS.has(w));
  const groupsB = [...b].filter((w) => GROUPS.has(w));
  if (groupsA.length && groupsB.length && !groupsA.some((g) => groupsB.includes(g))) return 0;
  return jaccard(a, b);
}

/** The closer of slug-to-slug and title-to-title similarity. */
export function topicSimilarity(a: { slug: string; title?: string }, b: { slug: string; title?: string }): number {
  return Math.max(
    similarity(topicWords(a.slug), topicWords(b.slug)),
    a.title && b.title ? similarity(topicWords(a.title), topicWords(b.title)) : 0,
  );
}

export interface DuplicateMatch {
  slug: string;
  title: string;
  overlap: number;
  topic: number;
}

/**
 * The first existing page that a candidate would duplicate, or null.
 * `existing` should be the live pages: published and not retired.
 */
export function findDuplicate<T>(
  candidate: { slug: string; title?: string; breeds: T[] },
  existing: { slug: string; title?: string; breeds: T[] }[],
): DuplicateMatch | null {
  for (const page of existing) {
    if (page.slug === candidate.slug) continue;
    if (isHeadToHead(page.breeds) !== isHeadToHead(candidate.breeds)) continue;
    const { overlap } = breedOverlap(candidate.breeds, page.breeds);
    const topic = topicSimilarity(candidate, page);
    if (overlap >= OVERLAP_THRESHOLD || topic >= TOPIC_THRESHOLD) {
      return { slug: page.slug, title: page.title ?? '', overlap, topic };
    }
  }
  return null;
}
