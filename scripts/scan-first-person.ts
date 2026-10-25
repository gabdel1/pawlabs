/**
 * Report first-person experience claims in the CMS content and local guides.
 *
 *   npx tsx scripts/scan-first-person.ts [--json=out.json] [--verbose]
 *   npx tsx scripts/scan-first-person.ts --check     (npm run check:first-person)
 *
 * Reads the CMS over its REST API — the same data the build renders — plus
 * the hand-written guide pages and the FAQ answer files. Read-only.
 *
 * --check is the build gate: it runs in prebuild and exits 1 on any hit, so a
 * profile that claims experience the site doesn't have cannot be published.
 * It also fails if the CMS's copies of shared modules (this detector, and the
 * comparison-overlap guard) have drifted from the site's.
 */

import fs from 'node:fs';
import path from 'node:path';
import { findFirstPerson, type FirstPersonHit } from '../src/lib/first-person';

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const args = process.argv.slice(2);
const jsonOut = args.find((a) => a.startsWith('--json='))?.split('=')[1];
const verbose = args.includes('--verbose');
const checkMode = args.includes('--check');

interface Finding {
  source: 'breed' | 'comparison' | 'guide' | 'faq';
  slug: string;
  field: string;
  hits: FirstPersonHit[];
}

const findings: Finding[] = [];
const add = (source: Finding['source'], slug: string, field: string, value: unknown, isHtml = true) => {
  if (typeof value !== 'string' || !value) return;
  const hits = findFirstPerson(value, { isHtml });
  if (hits.length) findings.push({ source, slug, field, hits });
};

const breeds: any[] = (await (await fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=0`)).json()).docs;
for (const b of breeds) {
  add('breed', b.slug, 'article', b.article);
  add('breed', b.slug, 'breedHistory', b.breedHistory);
  add('breed', b.slug, 'shortDescription', b.shortDescription, false);
  (b.strengths ?? []).forEach((s: any, i: number) => add('breed', b.slug, `strengths[${i}]`, s.point, false));
  (b.weaknesses ?? []).forEach((s: any, i: number) => add('breed', b.slug, `weaknesses[${i}]`, s.point, false));
}

const comparisons: any[] = (await (await fetch(`${API}/comparisons?where[status][equals]=published&limit=500&depth=0`)).json()).docs;
for (const c of comparisons) {
  add('comparison', c.slug, 'title', c.title, false);
  add('comparison', c.slug, 'summary', c.summary, false);
  add('comparison', c.slug, 'content', c.content);
  add('comparison', c.slug, 'verdict', c.verdict);
}

for (const file of fs.readdirSync('src/pages/guides').filter((f) => f.endsWith('.astro'))) {
  add('guide', file.replace(/\.astro$/, ''), 'page', fs.readFileSync(path.join('src/pages/guides', file), 'utf-8'));
}

for (const file of fs.readdirSync('src/data/faqs').filter((f) => f.endsWith('.json'))) {
  const data = JSON.parse(fs.readFileSync(path.join('src/data/faqs', file), 'utf-8'));
  for (const [k, v] of Object.entries(data.answers ?? {})) add('faq', data.slug, `answers.${k}`, v, false);
}

const bySource = (s: Finding['source']) => findings.filter((f) => f.source === s);
const docsAffected = (s: Finding['source']) => new Set(bySource(s).map((f) => f.slug)).size;
const hitCount = (s: Finding['source']) => bySource(s).reduce((n, f) => n + f.hits.length, 0);

console.log(`\nFirst-person scan — ${breeds.length} breeds, ${comparisons.length} comparisons, guides, FAQ files\n`);
console.log('  source       documents affected   hits');
for (const s of ['breed', 'comparison', 'guide', 'faq'] as const) {
  const total = s === 'breed' ? breeds.length : s === 'comparison' ? comparisons.length : null;
  console.log(`  ${s.padEnd(12)} ${String(docsAffected(s)).padStart(4)}${total ? ` of ${String(total).padEnd(4)}` : '        '}       ${String(hitCount(s)).padStart(4)}`);
}

const fieldCounts = new Map<string, number>();
for (const f of findings) {
  const key = `${f.source}.${f.field.replace(/\[\d+\]/, '[]')}`;
  fieldCounts.set(key, (fieldCounts.get(key) ?? 0) + f.hits.length);
}
console.log('\n  by field:');
for (const [k, n] of [...fieldCounts].sort((a, b) => b[1] - a[1])) console.log(`    ${String(n).padStart(4)}  ${k}`);

const matches = new Map<string, number>();
for (const f of findings) for (const h of f.hits) {
  const k = h.match.toLowerCase().replace('’', "'");
  matches.set(k, (matches.get(k) ?? 0) + 1);
}
console.log('\n  most common matches:');
for (const [k, n] of [...matches].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`    ${String(n).padStart(4)}  "${k}"`);

if (verbose) {
  console.log('\n  samples:');
  for (const f of findings.slice(0, 15)) {
    console.log(`    [${f.source}] ${f.slug} / ${f.field}`);
    for (const h of f.hits.slice(0, 2)) console.log(`        “${h.sentence.slice(0, 150)}”`);
  }
}

if (checkMode) {
  // Modules the CMS needs but cannot import from the site, kept as exact copies.
  const mirrored = ['first-person.ts', 'comparison-overlap.ts'].filter(
    (f) => fs.readFileSync(`cms/src/lib/${f}`, 'utf-8') !== fs.readFileSync(`src/lib/${f}`, 'utf-8'),
  );
  for (const f of mirrored) console.error(`\n  ✗ cms/src/lib/${f} differs from src/lib/${f} — copy it across.`);
  const drifted = mirrored.length > 0;
  if (findings.length) {
    console.error(`\n  ✗ first-person experience in published content — ${findings.length} field(s):`);
    for (const f of findings.slice(0, 20)) console.error(`      [${f.source}] ${f.slug} / ${f.field}: “${f.hits[0].sentence.slice(0, 110)}”`);
    if (findings.length > 20) console.error(`      … and ${findings.length - 20} more (run without --check for the full report)`);
  }
  if (drifted || findings.length) process.exit(1);
  console.log('  ✓ no first-person experience claims\n');
  process.exit(0);
}

if (jsonOut) {
  fs.writeFileSync(jsonOut, JSON.stringify(findings, null, 2));
  console.log(`\n  full findings written to ${jsonOut}`);
}
console.log();
