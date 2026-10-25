/**
 * Apply reviewed first-person rewrites to the CMS database.
 *
 *   npx tsx scripts/apply-first-person-rewrites.ts            (dry run: what would change)
 *   npx tsx scripts/apply-first-person-rewrites.ts --apply    (writes; take a pg_dump first)
 *
 * Reads data/rewrites/first-person/<slug>.json from rewrite-first-person.ts.
 * A field is written only if the database still holds exactly the text the
 * proposal was made from — anything edited since is skipped and listed, never
 * overwritten. Each breed is one transaction. updated_at is bumped, which is
 * correct: the page's content did change, and the sitemap lastmod follows it.
 *
 * Only `article` and `breed_history` are touched. Trait scores, FAQ answers,
 * quick answers, the AI disclosure and everything else stay as they are.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { findFirstPerson } from '../src/lib/first-person';

// pg is a CMS dependency; the site has no database client of its own.
const pg = createRequire(path.resolve('cms/package.json'))('pg');

const DIR = path.resolve('data/rewrites/first-person');
const apply = process.argv.includes('--apply');
const COLUMN = { article: 'article', breedHistory: 'breed_history' } as const;

const env = fs.readFileSync('cms/.env', 'utf-8');
// DATABASE_URI in the environment wins, for rehearsing against a copy.
const uri = process.env.DATABASE_URI ?? env.match(/^DATABASE_URI=(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
if (!uri) throw new Error('DATABASE_URI missing from cms/.env');

const client = new pg.Client({ connectionString: uri });
await client.connect();

let written = 0;
let unchanged = 0;
const skipped: string[] = [];
const residual: string[] = [];

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort()) {
  const record = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf-8'));
  const updates: { column: string; value: string }[] = [];

  const { rows } = await client.query('select article, breed_history from breeds where id = $1 and slug = $2', [record.id, record.slug]);
  if (!rows.length) { skipped.push(`${record.slug}: not found`); continue; }

  for (const [field, f] of Object.entries<any>(record.fields)) {
    const column = COLUMN[field as keyof typeof COLUMN];
    if (!column) continue;
    if (f.proposed === f.original) { unchanged++; continue; }
    if (rows[0][column] !== f.original) { skipped.push(`${record.slug}/${field}: changed in the CMS since the proposal was made`); continue; }
    const left = findFirstPerson(f.proposed);
    if (left.length) residual.push(`${record.slug}/${field}: ${left.length} hit(s) remain (held-back paragraphs)`);
    updates.push({ column, value: f.proposed });
  }
  if (!updates.length) continue;

  if (apply) {
    await client.query('begin');
    try {
      for (const u of updates) {
        await client.query(`update breeds set ${u.column} = $1, updated_at = now() where id = $2`, [u.value, record.id]);
      }
      await client.query('commit');
    } catch (e) {
      await client.query('rollback');
      throw e;
    }
  }
  written += updates.length;
}

await client.end();

console.log(`${apply ? 'Wrote' : 'Would write'} ${written} field(s); ${unchanged} already clean; ${skipped.length} skipped.`);
for (const s of skipped) console.log(`  skipped  ${s}`);
for (const r of residual) console.log(`  residual ${r}`);
if (!apply) console.log('\nDry run. Take a pg_dump, then re-run with --apply.');
