/**
 * Move breed sections from a redirected duplicate comparison into the page
 * that replaces it.
 *
 *   npx tsx scripts/merge-comparisons.ts            (dry run: previews only)
 *   npx tsx scripts/merge-comparisons.ts --apply    (writes; take a pg_dump first)
 *
 * Driven by data/comparison-merges.json. Each named section (an <h3> for that
 * breed and everything up to the next heading) is copied verbatim and appended
 * under an unnumbered "Also worth considering" heading, so it adds options
 * without pretending to re-rank the page it joins. The breed is added to the
 * page's breed list so it appears in the trait table and on its own profile's
 * "Comparisons featuring" list.
 *
 * Dry run writes before/after HTML to data/rewrites/comparison-merges/ and
 * lists any moved sentence that leans on its old page ("this ranking",
 * "runner-up") for a human to check. The source page is not modified: it is
 * already redirected and stays in the CMS untouched.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const pg = createRequire(path.resolve('cms/package.json'))('pg');
const apply = process.argv.includes('--apply');
const PREVIEW = path.resolve('data/rewrites/comparison-merges');
const { merges } = JSON.parse(fs.readFileSync('data/comparison-merges.json', 'utf-8'));

// DATABASE_URI in the environment wins, for rehearsing against a copy.
const uri =
  process.env.DATABASE_URI ??
  fs.readFileSync('cms/.env', 'utf-8').match(/^DATABASE_URI=(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
const client = new pg.Client({ connectionString: uri });
await client.connect();

const CONTEXTUAL = /\b(this (?:ranking|list|shortlist)|ranks?|ranked|runner-up|bottom of|top of|remaining options|the others)\b/i;

/** The <h3> section for a breed, numbered or not, up to the next heading. */
function sectionFor(html: string, breed: string): string | null {
  const escaped = breed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = html.match(new RegExp(`<h3[^>]*>\\s*(?:\\d+\\.\\s*)?${escaped}\\s*</h3>([\\s\\S]*?)(?=<h[23][^>]*>|$)`, 'i'));
  return m ? `<h3>${breed}</h3>${m[1].trim()}` : null;
}

fs.mkdirSync(PREVIEW, { recursive: true });
let changed = 0;

for (const merge of merges) {
  const { rows } = await client.query(
    'select id, slug, content from comparisons where slug = any($1)',
    [[merge.keep, merge.from]],
  );
  const keep = rows.find((r: any) => r.slug === merge.keep);
  const from = rows.find((r: any) => r.slug === merge.from);
  if (!keep || !from) { console.log(`✗ ${merge.keep} ← ${merge.from}: page not found`); continue; }
  if (!merge.sections.length) { console.log(`· ${merge.keep} ← ${merge.from}: nothing to move (${merge.why})`); continue; }

  const moved: string[] = [];
  const breedIds: number[] = [];
  for (const breed of merge.sections) {
    const section = sectionFor(from.content, breed);
    if (!section) { console.log(`  ✗ no "${breed}" section on ${merge.from}`); continue; }
    if (sectionFor(keep.content, breed)) { console.log(`  · ${breed} already on ${merge.keep}`); continue; }
    const b = await client.query('select id from breeds where name = $1', [breed]);
    if (!b.rows.length) { console.log(`  ✗ no breed named "${breed}"`); continue; }
    moved.push(section);
    breedIds.push(b.rows[0].id);
    for (const sentence of section.replace(/<[^>]+>/g, ' ').split(/(?<=[.!?])\s+/)) {
      if (CONTEXTUAL.test(sentence)) console.log(`  ? ${breed}: "${sentence.trim().slice(0, 140)}"`);
    }
  }
  if (!moved.length) continue;

  const merged = `${keep.content}<h2>Also worth considering</h2>${moved.join('')}`;
  fs.writeFileSync(path.join(PREVIEW, `${merge.keep}.before.html`), keep.content);
  fs.writeFileSync(path.join(PREVIEW, `${merge.keep}.after.html`), merged);
  console.log(`${apply ? '✓' : '→'} ${merge.keep} ← ${merge.from}: ${moved.length} section(s), +${merged.length - keep.content.length} chars`);

  if (apply) {
    await client.query('begin');
    try {
      await client.query('update comparisons set content = $1, updated_at = now() where id = $2', [merged, keep.id]);
      const { rows: [{ max }] } = await client.query(
        `select coalesce(max("order"), 0) as max from comparisons_rels where parent_id = $1 and path = 'breeds'`,
        [keep.id],
      );
      for (const [i, id] of breedIds.entries()) {
        await client.query(
          `insert into comparisons_rels ("order", parent_id, path, breeds_id) values ($1, $2, 'breeds', $3)`,
          [Number(max) + i + 1, keep.id, id],
        );
      }
      await client.query('commit');
    } catch (e) {
      await client.query('rollback');
      throw e;
    }
  }
  changed++;
}

await client.end();
console.log(`\n${apply ? 'Merged' : 'Would merge into'} ${changed} page(s).${apply ? '' : ' Dry run — previews in data/rewrites/comparison-merges/.'}`);
