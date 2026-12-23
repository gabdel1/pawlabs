/**
 * Write a reviewed list of height, weight and life span corrections to the CMS.
 *
 *   npx tsx scripts/apply-breed-figures.ts --file=data/rewrites/<file>.json [--apply]
 *
 * Take a pg_dump first. Refuses everything if any breed no longer holds the
 * `old` figures. Without --apply it only checks. One transaction.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const COLUMNS: Record<string, string> = { height: 'height', weight: 'weight', lifeExpectancy: 'life_expectancy' };
type Pair = [number | null, number | null];
interface Change { slug: string; field: string; old: Pair; new: Pair }

const pg = createRequire(path.resolve('cms/package.json'))('pg');
const file = process.argv.find((a) => a.startsWith('--file='))?.slice(7);
const apply = process.argv.includes('--apply');
if (!file) {
  console.error('usage: apply-breed-figures.ts --file=<json> [--apply]');
  process.exit(1);
}
const { changes } = JSON.parse(fs.readFileSync(file, 'utf-8')) as { changes: Change[] };
const connectionString =
  process.env.DATABASE_URI ??
  fs.readFileSync('cms/.env', 'utf-8').match(/^DATABASE_URI=(.*)$/m)?.[1]?.replace(/^["']|["']$/g, '');
const client = new pg.Client({ connectionString });
await client.connect();
try {
  await client.query('begin');
  for (const c of changes) {
    const col = COLUMNS[c.field];
    if (!col) throw new Error(`${c.slug}: unknown field ${c.field}`);
    const { rowCount } = await client.query(
      `update breeds set ${col}_min = $1, ${col}_max = $2, updated_at = now()
        where slug = $3 and ${col}_min is not distinct from $4 and ${col}_max is not distinct from $5`,
      [...c.new, c.slug, ...c.old],
    );
    if (rowCount !== 1) throw new Error(`${c.slug}: ${c.field} is not ${c.old.join('–')} in the CMS`);
    console.log(`  ${c.slug} ${c.field}: ${c.old.join('–')} → ${c.new.map((n) => n ?? '…').join('–')}`);
  }
  await client.query(apply ? 'commit' : 'rollback');
  console.log(apply ? `Applied ${changes.length} corrections.` : `${changes.length} corrections check out. Nothing was changed; add --apply to write.`);
} catch (e) {
  await client.query('rollback').catch(() => {});
  console.error(`✗ ${(e as Error).message}. Nothing was changed.`);
  process.exitCode = 1;
}
await client.end();
