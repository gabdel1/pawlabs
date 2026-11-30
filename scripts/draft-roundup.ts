#!/usr/bin/env tsx
/**
 * Draft a new lifestyle roundup for one angle, as a proposal to review —
 * nothing in the CMS changes.
 *
 *   npx tsx scripts/draft-roundup.ts --angle=<angle key from content-styles.ts>
 *
 * Picks the breeds the same way the daily route does (inAnglePool, then the
 * angle's trait score, top six), writes with the same roundup writer, and
 * saves data/rewrites/roundups/<angle>.json with the breeds and criteria.
 * Used when a roundup is wanted ahead of the content plan, for review first.
 */

import fs from 'node:fs';
import path from 'node:path';
import { ANGLES, scoreForAngle, inAnglePool } from '../cms/src/lib/content-styles';
import { generateRoundup, type RoundupBreed } from '../cms/src/lib/generate-roundup';

const envPath = path.resolve(process.cwd(), 'cms/.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const key = process.argv.find((a) => a.startsWith('--angle='))?.slice(8);
const criteriaArg = process.argv.find((a) => a.startsWith('--criteria='))?.slice(11);
const angle = ANGLES.find((a) => a.key === key);
if (!angle) {
  console.error(`usage: draft-roundup.ts --angle=<key> [--criteria=a,b,c]; known: ${ANGLES.map((a) => a.key).join(', ')}`);
  process.exit(1);
}

const docs: any[] = (await (await fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=0`)).json()).docs;
const picked = docs
  .filter((b) => inAnglePool(b, angle))
  .map((b) => ({ b, s: scoreForAngle(b.traits, b.size, angle) }))
  .filter((x) => x.s > 0)
  .sort((x, y) => y.s - x.s)
  .slice(0, 6);

const breeds: RoundupBreed[] = picked.map(({ b, s }) => ({
  id: String(b.id), name: b.name, slug: b.slug, size: b.size, breedGroup: b.breedGroup,
  shortDescription: b.shortDescription, fit: s, traits: b.traits,
}));
console.log(`[roundup] ${angle.key}: ${breeds.map((b, i) => `${b.name} (${picked[i].s})`).join(', ')}`);

const article = await generateRoundup({ angleLabel: angle.label, intent: angle.intent, breeds });
const criteria = criteriaArg ? criteriaArg.split(',') : ['trainability', 'apartmentFriendly', 'barkingControl', 'energyLevel', 'easyGrooming'];

const file = path.resolve(process.cwd(), `data/rewrites/roundups/${angle.key}.json`);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify({
  angle: angle.key,
  generatedAt: new Date().toISOString(),
  breeds: breeds.map((b) => ({ id: Number(b.id), slug: b.slug, name: b.name })),
  criteria,
  new: article,
}, null, 2) + '\n');
const words = article.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log(`[roundup] "${article.title}" (${words} words) -> ${path.relative(process.cwd(), file)}`);
