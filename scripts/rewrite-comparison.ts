#!/usr/bin/env tsx
/**
 * Write a fresh version of an existing head-to-head with the current
 * generator, as a proposal to review — nothing in the CMS changes.
 *
 *   npx tsx scripts/rewrite-comparison.ts --slug=<comparison slug>
 *
 * Written for the look-alike pairs retired in October and restored on
 * 2026-11-30: their pages were the older, thinner write-ups. The proposal goes
 * to data/rewrites/comparisons/<slug>.json with the old and new text side by
 * side; scripts/apply-comparison-rewrite.ts puts it into the CMS. The slug,
 * breeds and criteria stay as they are, so the URL does not change.
 */

import fs from 'node:fs';
import path from 'node:path';
import { generateBreedComparison, type BreedForComparison } from '../cms/src/lib/generate-comparison';

const envPath = path.resolve(process.cwd(), 'cms/.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const slug = process.argv.find((a) => a.startsWith('--slug='))?.slice(7);
if (!slug) {
  console.error('usage: rewrite-comparison.ts --slug=<comparison slug>');
  process.exit(1);
}

const res = await fetch(`${API}/comparisons?where[slug][equals]=${encodeURIComponent(slug)}&depth=1&limit=1`);
const doc = (await res.json()).docs?.[0];
if (!doc) throw new Error(`no comparison "${slug}"`);
const breeds = (doc.breeds ?? []).filter((b: any) => typeof b === 'object');
if (breeds.length !== 2) throw new Error(`"${slug}" has ${breeds.length} breeds; this script is for head-to-heads`);

const forModel: BreedForComparison[] = breeds.map((b: any) => ({
  id: String(b.id), name: b.name, slug: b.slug, petType: b.petType,
  breedGroup: b.breedGroup, size: b.size, shortDescription: b.shortDescription, traits: b.traits,
}));
const criteria = (doc.comparisonCriteria ?? []).map((c: any) => c.criterion).filter(Boolean);

const article = await generateBreedComparison(forModel, criteria);

const out = {
  slug,
  id: doc.id,
  generatedAt: new Date().toISOString(),
  breeds: breeds.map((b: any) => b.slug),
  criteria,
  old: { title: doc.title, summary: doc.summary, content: doc.content, verdict: doc.verdict, updatedAt: doc.updatedAt },
  new: { title: article.title, summary: article.summary, content: article.content, verdict: article.verdict },
};
const file = path.resolve(process.cwd(), `data/rewrites/comparisons/${slug}.json`);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
const words = (h: string) => h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log(`[rewrite] ${slug}: ${words(doc.content)} -> ${words(article.content)} words; proposal in ${path.relative(process.cwd(), file)}`);
