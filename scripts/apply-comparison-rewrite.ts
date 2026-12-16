/**
 * Put a reviewed comparison rewrite from data/rewrites/comparisons/ into the CMS.
 *
 *   npx tsx scripts/apply-comparison-rewrite.ts --slug=<slug>            (checks only)
 *   npx tsx scripts/apply-comparison-rewrite.ts --slug=<slug> --apply    (take a pg_dump first)
 *
 * The draft file holds `old.updatedAt` (the comparison's updated_at when the
 * draft was written) and `new`: any of title, summary, content and verdict.
 * Fields left out are not touched. The slug never changes, so the URL stays.
 * If the draft also has a top-level `breeds` list (slugs, in display order)
 * that differs from the comparison's current breeds, the breed list is
 * replaced too: rankings can gain or lose breeds. Pairs keep theirs.
 *
 * Refuses to run if the comparison was edited in the CMS after the draft was
 * written, or if any new text claims first-person experience. Without --apply
 * it only prints what would change. With it, one update.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { findFirstPerson } from '../src/lib/first-person';

const FIELDS = ['title', 'summary', 'content', 'verdict'] as const;

const pg = createRequire(path.resolve('cms/package.json'))('pg');
const apply = process.argv.includes('--apply');
const slug = process.argv.find((a) => a.startsWith('--slug='))?.slice(7);
if (!slug) {
  console.error('usage: apply-comparison-rewrite.ts --slug=<slug> [--apply]');
  process.exit(1);
}

const uri =
  process.env.DATABASE_URI ??
  fs.readFileSync('cms/.env', 'utf-8').match(/^DATABASE_URI=(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
const client = new pg.Client({ connectionString: uri });
await client.connect();

try {
  const draft = JSON.parse(fs.readFileSync(`data/rewrites/comparisons/${slug}.json`, 'utf-8'));
  const { old, new: next } = draft;
  const wanted: string[] | undefined = draft.breeds;
  const unknown = Object.keys(next).filter((k) => !(FIELDS as readonly string[]).includes(k));
  if (unknown.length) throw new Error(`unknown fields in the draft: ${unknown.join(', ')}`);

  const hits = FIELDS.flatMap((k) =>
    typeof next[k] === 'string' ? findFirstPerson(next[k].replace(/<[^>]+>/g, ' ')) : [],
  );
  if (hits.length) throw new Error(`first-person claim: "${hits[0].sentence}"`);

  const {
    rows: [doc],
  } = await client.query('select * from comparisons where slug = $1', [slug]);
  if (!doc) throw new Error('not in the CMS');
  if (new Date(doc.updated_at).getTime() !== new Date(old.updatedAt).getTime()) {
    throw new Error(`edited in the CMS since the draft was written (${doc.updated_at.toISOString()})`);
  }

  const sets: string[] = [];
  const values: unknown[] = [];
  const words = (h: unknown) =>
    String(h ?? '')
      .replace(/<[^>]+>/g, ' ')
      .split(/\s+/)
      .filter(Boolean).length;
  for (const key of FIELDS) {
    if (!(key in next)) continue;
    console.log(`  ${key}: ${words(doc[key])} → ${words(next[key])} words`);
    values.push(next[key]);
    sets.push(`${key} = $${values.length}`);
  }

  // Breed list: replace only when the draft names a different set or order.
  let breedIds: number[] | null = null;
  if (Array.isArray(wanted) && wanted.length) {
    const { rows: current } = await client.query(
      `select b.slug from comparisons_rels r join breeds b on b.id = r.breeds_id
        where r.parent_id = $1 and r.path = 'breeds' order by r."order"`,
      [doc.id],
    );
    const now = current.map((r: { slug: string }) => r.slug);
    if (now.join(',') !== wanted.join(',')) {
      const { rows } = await client.query('select id, slug from breeds where slug = any($1)', [wanted]);
      const ids = new Map(rows.map((r: { id: number; slug: string }) => [r.slug, r.id]));
      const missing = wanted.filter((w) => !ids.has(w));
      if (missing.length) throw new Error(`unknown breeds: ${missing.join(', ')}`);
      breedIds = wanted.map((w) => ids.get(w) as number);
      console.log(`  breeds: ${now.join(', ')}\n       → ${wanted.join(', ')}`);
    }
  }

  if (apply) {
    values.push(doc.id);
    await client.query('begin');
    try {
      await client.query(
        `update comparisons set ${[...sets, 'updated_at = now()'].join(', ')} where id = $${values.length}`,
        values,
      );
      if (breedIds) {
        await client.query(`delete from comparisons_rels where parent_id = $1 and path = 'breeds'`, [doc.id]);
        for (const [i, id] of breedIds.entries()) {
          await client.query(
            `insert into comparisons_rels ("order", parent_id, path, breeds_id) values ($1, $2, 'breeds', $3)`,
            [i + 1, doc.id, id],
          );
        }
      }
      await client.query('commit');
    } catch (err) {
      await client.query('rollback');
      throw err;
    }
  }
  console.log(apply ? `Applied to ${slug}.` : 'Checks passed. Nothing was changed; add --apply to write.');
} catch (e) {
  console.error(`✗ ${slug}: ${(e as Error).message}. Nothing was changed.`);
  process.exitCode = 1;
}
await client.end();
