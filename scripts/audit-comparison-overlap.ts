/**
 * Find comparison pages that cover the same ground.
 *
 *   npx tsx scripts/audit-comparison-overlap.ts [--json=out.json] [--all]
 *
 * Read-only. Compares every pair of live (published, not retired) comparison
 * pages on two signals:
 *
 *   breed overlap  shared breeds ÷ breeds on the smaller page. 100% means one
 *                  page's lineup is contained in the other's.
 *   topic match    similarity of the slugs and titles once the words every
 *                  page shares ("best", "dogs", "for") are removed.
 *
 * A pair is flagged when breed overlap is at least 60%, or when the topics
 * match closely. Head-to-heads (2–3 breeds) are only compared with each other:
 * a Beagle-vs-Basset page sitting inside a hound roundup is not a duplicate.
 * The same thresholds guard the generator (cms/src/lib/comparison-overlap.ts).
 */

import fs from 'node:fs';
import { isRetired } from '../src/lib/retired';
import { breedOverlap, isHeadToHead, topicSimilarity, OVERLAP_THRESHOLD, TOPIC_THRESHOLD } from '../src/lib/comparison-overlap';

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const args = process.argv.slice(2);
const jsonOut = args.find((a) => a.startsWith('--json='))?.split('=')[1];
const showAll = args.includes('--all');

const docs: any[] = (await (await fetch(`${API}/comparisons?where[status][equals]=published&limit=500&depth=0`)).json()).docs;
const breedNames = new Map<number, string>(
  ((await (await fetch(`${API}/breeds?limit=500&depth=0`)).json()).docs as any[]).map((b) => [b.id, b.name]),
);
const live = docs.filter((d) => !isRetired(d.slug));

interface Pair {
  a: any;
  b: any;
  overlap: number;
  shared: number[];
  topic: number;
}

const pairs: Pair[] = [];
for (let i = 0; i < live.length; i++) {
  for (let j = i + 1; j < live.length; j++) {
    const a = live[i];
    const b = live[j];
    const ba: number[] = a.breeds ?? [];
    const bb: number[] = b.breeds ?? [];
    // A head-to-head inside a roundup is a different kind of page.
    if (isHeadToHead(ba) !== isHeadToHead(bb)) continue;
    const { overlap, shared } = breedOverlap(ba, bb);
    const topic = topicSimilarity(a, b);
    if (showAll || overlap >= OVERLAP_THRESHOLD || topic >= TOPIC_THRESHOLD) pairs.push({ a, b, overlap, shared, topic });
  }
}
pairs.sort((x, y) => Math.max(y.overlap, y.topic) - Math.max(x.overlap, x.topic));

const day = (d: string) => (d ?? '').slice(0, 10);
const pct = (n: number) => `${Math.round(n * 100)}%`;

console.log(`\nComparison overlap audit — ${live.length} live pages (${docs.length - live.length} retired skipped)`);
console.log(`Flagged: breed overlap ≥ ${pct(OVERLAP_THRESHOLD)} or topic match ≥ ${pct(TOPIC_THRESHOLD)}\n`);
console.log('| # | Page A (published) | Page B (published) | Breeds | Overlap | Topic |');
console.log('|---|---|---|---|---|---|');
pairs.forEach((p, i) => {
  console.log(
    `| ${i + 1} | ${p.a.slug} (${day(p.a.publishedDate)}) | ${p.b.slug} (${day(p.b.publishedDate)}) | ${p.shared.length} shared of ${p.a.breeds.length}/${p.b.breeds.length} | ${pct(p.overlap)} | ${pct(p.topic)} |`,
  );
});
if (!pairs.length) console.log('(none)');

if (jsonOut) {
  fs.writeFileSync(
    jsonOut,
    JSON.stringify(
      pairs.map((p) => ({
        a: { slug: p.a.slug, title: p.a.title, published: day(p.a.publishedDate), breeds: p.a.breeds.map((id: number) => breedNames.get(id)) },
        b: { slug: p.b.slug, title: p.b.title, published: day(p.b.publishedDate), breeds: p.b.breeds.map((id: number) => breedNames.get(id)) },
        shared: p.shared.map((id) => breedNames.get(id)),
        overlap: Math.round(p.overlap * 100),
        topic: Math.round(p.topic * 100),
      })),
      null,
      2,
    ),
  );
  console.log(`\nwritten to ${jsonOut}`);
}
console.log();
