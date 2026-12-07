/**
 * Put a reviewed roundup rewrite from data/rewrites/roundups/ into the CMS.
 *
 *   npx tsx scripts/apply-roundup-rewrite.ts --slug=<slug> [--slug=<slug>]   (checks only)
 *   npx tsx scripts/apply-roundup-rewrite.ts --slug=<slug> --apply           (take a pg_dump first)
 *
 * Replaces the title, summary, text, verdict, breeds and table criteria. The
 * slug and publication date stay, so the URL does not change. Refuses to run
 * if the page was edited in the CMS after the rewrite was written, because the
 * edit would be lost. Without --apply it only reads. With it, everything
 * happens in one transaction.
 */

import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import { findFirstPerson } from '../src/lib/first-person';

const pg = createRequire(path.resolve('cms/package.json'))('pg');
const apply = process.argv.includes('--apply');
const slugs = process.argv.filter((a) => a.startsWith('--slug=')).map((a) => a.slice(7));
if (!slugs.length) {
  console.error('usage: apply-roundup-rewrite.ts --slug=<slug> [--slug=<slug>] [--apply]');
  process.exit(1);
}

// DATABASE_URI in the environment wins, for rehearsing against a copy.
const uri =
  process.env.DATABASE_URI ??
  fs.readFileSync('cms/.env', 'utf-8').match(/^DATABASE_URI=(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
const client = new pg.Client({ connectionString: uri });
await client.connect();

try {
  const plans = [];
  for (const slug of slugs) {
    const { old, new: next } = JSON.parse(fs.readFileSync(`data/rewrites/roundups/${slug}.json`, 'utf-8'));

    const hits = [next.title, next.summary, next.content, next.verdict]
      .flatMap((t: string) => findFirstPerson(t.replace(/<[^>]+>/g, ' ')));
    if (hits.length) throw new Error(`${slug}: first-person claim: "${hits[0].sentence}"`);

    const { rows: [page] } = await client.query('select id, title, updated_at from comparisons where slug = $1', [slug]);
    if (!page) throw new Error(`${slug}: not in the CMS`);
    if (new Date(page.updated_at).getTime() !== new Date(old.updatedAt).getTime()) {
      throw new Error(`${slug}: edited in the CMS since the rewrite was written (${page.updated_at.toISOString()})`);
    }

    const { rows: breeds } = await client.query(`select id, slug from breeds where slug = any($1) and status = 'published'`, [next.breeds]);
    const breedIds: number[] = next.breeds.map((s: string) => {
      const b = breeds.find((x: any) => x.slug === s);
      if (!b) throw new Error(`${slug}: no published breed "${s}"`);
      return b.id;
    });

    console.log(`→ ${slug}: "${page.title}" → "${next.title}", ${breedIds.length} breeds`);
    plans.push({ id: page.id, next, breedIds });
  }

  if (apply) {
    await client.query('begin');
    for (const { id, next, breedIds } of plans) {
      await client.query(
        'update comparisons set title = $1, summary = $2, content = $3, verdict = $4, updated_at = now() where id = $5',
        [next.title, next.summary, next.content, next.verdict, id],
      );
      await client.query(`delete from comparisons_rels where parent_id = $1 and path = 'breeds'`, [id]);
      for (const [i, breedId] of breedIds.entries()) {
        await client.query(`insert into comparisons_rels ("order", parent_id, path, breeds_id) values ($1, $2, 'breeds', $3)`, [i + 1, id, breedId]);
      }
      await client.query('delete from comparisons_comparison_criteria where _parent_id = $1', [id]);
      for (const [i, criterion] of next.criteria.entries()) {
        await client.query(
          'insert into comparisons_comparison_criteria (_order, _parent_id, id, criterion) values ($1, $2, $3, $4)',
          [i + 1, id, randomBytes(12).toString('hex'), criterion],
        );
      }
    }
    await client.query('commit');
  }
  console.log(apply ? 'Applied.' : 'Checks passed. Nothing was changed; add --apply to write.');
} catch (e) {
  if (apply) await client.query('rollback');
  console.error(`✗ ${(e as Error).message}. Nothing was changed.`);
  process.exitCode = 1;
}
await client.end();
