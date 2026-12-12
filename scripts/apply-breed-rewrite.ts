/**
 * Put a reviewed breed profile upgrade from data/rewrites/breeds/ into the CMS.
 *
 *   npx tsx scripts/apply-breed-rewrite.ts --slug=<slug>            (checks only)
 *   npx tsx scripts/apply-breed-rewrite.ts --slug=<slug> --apply    (take a pg_dump first)
 *
 * The draft file holds `old` (the breed's updated_at when the draft was
 * written) and `new`: any of the text and number fields listed in FIELDS, and
 * optionally full replacement lists for strengths, weaknesses and colors.
 * Fields left out are not touched. The slug never changes, so the URL stays.
 *
 * Refuses to run if the breed was edited in the CMS after the draft was
 * written, or if any new text claims first-person experience. Without --apply
 * it only reads and prints what would change. With it, one transaction.
 */

import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import { findFirstPerson } from '../src/lib/first-person';

// CMS field name in the draft → column in the breeds table.
const FIELDS: Record<string, string> = {
  shortDescription: 'short_description',
  breedHistory: 'breed_history',
  article: 'article',
  heightMin: 'height_min',
  heightMax: 'height_max',
  weightMin: 'weight_min',
  weightMax: 'weight_max',
  lifeExpectancyMin: 'life_expectancy_min',
  lifeExpectancyMax: 'life_expectancy_max',
  coatType: 'coat_type',
  coatLength: 'coat_length',
  traitsEnergyLevel: 'traits_energy_level',
  traitsSheddingLevel: 'traits_shedding_level',
  traitsBarkingLevel: 'traits_barking_level',
};
// List field → table whose rows are (_order, _parent_id, id, <column>).
const LISTS: Record<string, [string, string]> = {
  strengths: ['breeds_strengths', 'point'],
  weaknesses: ['breeds_weaknesses', 'point'],
  colors: ['breeds_colors', 'color'],
};
const TEXT_FIELDS = ['shortDescription', 'breedHistory', 'article'];

const pg = createRequire(path.resolve('cms/package.json'))('pg');
const apply = process.argv.includes('--apply');
const slug = process.argv.find((a) => a.startsWith('--slug='))?.slice(7);
if (!slug) {
  console.error('usage: apply-breed-rewrite.ts --slug=<slug> [--apply]');
  process.exit(1);
}

const uri =
  process.env.DATABASE_URI ??
  fs.readFileSync('cms/.env', 'utf-8').match(/^DATABASE_URI=(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
const client = new pg.Client({ connectionString: uri });
await client.connect();

try {
  const { old, new: next } = JSON.parse(fs.readFileSync(`data/rewrites/breeds/${slug}.json`, 'utf-8'));
  const unknown = Object.keys(next).filter((k) => !(k in FIELDS) && !(k in LISTS));
  if (unknown.length) throw new Error(`unknown fields in the draft: ${unknown.join(', ')}`);

  const texts = [...TEXT_FIELDS.map((k) => next[k]), ...Object.keys(LISTS).flatMap((k) => next[k] ?? [])]
    .filter((t): t is string => typeof t === 'string');
  const hits = texts.flatMap((t) => findFirstPerson(t.replace(/<[^>]+>/g, ' ')));
  if (hits.length) throw new Error(`first-person claim: "${hits[0].sentence}"`);

  const { rows: [breed] } = await client.query('select * from breeds where slug = $1', [slug]);
  if (!breed) throw new Error('not in the CMS');
  if (new Date(breed.updated_at).getTime() !== new Date(old.updatedAt).getTime()) {
    throw new Error(`edited in the CMS since the draft was written (${breed.updated_at.toISOString()})`);
  }

  const sets: string[] = [];
  const values: unknown[] = [];
  for (const [key, col] of Object.entries(FIELDS)) {
    if (!(key in next)) continue;
    const before = breed[col];
    const shown = (v: unknown) => (typeof v === 'string' && v.length > 60 ? `${v.length} chars` : JSON.stringify(v));
    console.log(`  ${key}: ${shown(before)} → ${shown(next[key])}`);
    values.push(next[key]);
    sets.push(`${col} = $${values.length}`);
  }
  for (const [key, [table, col]] of Object.entries(LISTS)) {
    if (!(key in next)) continue;
    const { rows } = await client.query(`select ${col} from ${table} where _parent_id = $1 order by _order`, [breed.id]);
    console.log(`  ${key}: [${rows.map((r: any) => r[col]).join(' | ')}] → [${next[key].join(' | ')}]`);
  }

  if (apply) {
    await client.query('begin');
    values.push(breed.id);
    await client.query(`update breeds set ${[...sets, 'updated_at = now()'].join(', ')} where id = $${values.length}`, values);
    for (const [key, [table, col]] of Object.entries(LISTS)) {
      if (!(key in next)) continue;
      await client.query(`delete from ${table} where _parent_id = $1`, [breed.id]);
      for (const [i, item] of (next[key] as string[]).entries()) {
        await client.query(
          `insert into ${table} (_order, _parent_id, id, ${col}) values ($1, $2, $3, $4)`,
          [i + 1, breed.id, randomBytes(12).toString('hex'), item],
        );
      }
    }
    await client.query('commit');
  }
  console.log(apply ? `Applied to ${slug}.` : 'Checks passed. Nothing was changed; add --apply to write.');
} catch (e) {
  if (apply) await client.query('rollback').catch(() => {});
  console.error(`✗ ${slug}: ${(e as Error).message}. Nothing was changed.`);
  process.exitCode = 1;
}
await client.end();
