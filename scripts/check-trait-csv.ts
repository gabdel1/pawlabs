/**
 * Confirm the downloadable trait CSV says what the breed profiles say.
 *
 *   npx tsx scripts/check-trait-csv.ts [--dist=dist]
 *
 * Reads /data/breed-trait-scores.csv from the build and, for every row, the
 * scores printed on that breed's profile page ("Trainability … 4/10"). Every
 * breed must have a profile, every score must be found, and every score must
 * match. Columns kept out of the download on purpose must stay out. Exits 1
 * otherwise.
 */

import fs from 'node:fs';
import path from 'node:path';
import { CSV_TRAITS, NOT_IN_CSV } from '../src/lib/trait-rankings';

const distArg = process.argv.find((a) => a.startsWith('--dist='))?.split('=')[1];
const DIST = path.resolve(process.cwd(), distArg ?? 'dist');

const [header, ...lines] = fs.readFileSync(path.join(DIST, 'data/breed-trait-scores.csv'), 'utf-8').trim().split('\n');
const columns = header.split(',');
const column = (key: string) => key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const problems: string[] = [];
let compared = 0;
for (const key of NOT_IN_CSV) if (columns.includes(column(key))) problems.push(`${column(key)} must not be in the download`);
for (const line of lines) {
  // Breed names contain no commas or quotes, so a plain split is safe here.
  const row = Object.fromEntries(line.split(',').map((v, i) => [columns[i], v]));
  const file = path.join(DIST, 'breeds', row.slug, 'index.html');
  if (!fs.existsSync(file)) { problems.push(`${row.slug}: no profile page`); continue; }
  const html = fs.readFileSync(file, 'utf-8');
  for (const trait of CSV_TRAITS) {
    const csvValue = row[column(trait.key)];
    const m = html.match(new RegExp(`${escape(trait.label)}</span>\\s*<span[^>]*>(\\d+)/10</span>`));
    if (!m) { if (csvValue) problems.push(`${row.slug}: ${trait.label} not on the profile`); continue; }
    compared++;
    if (m[1] !== csvValue) problems.push(`${row.slug}: ${trait.label} is ${m[1]} on the profile, ${csvValue} in the CSV`);
  }
}

console.log(`\n  trait CSV — ${lines.length} breeds, ${compared} scores compared with their profiles`);
if (problems.length) {
  for (const p of problems.slice(0, 30)) console.log(`    ${p}`);
  process.exit(1);
}
console.log('  all scores match\n');
