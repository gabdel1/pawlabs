/**
 * Fold the hand edits in data/rewrites/first-person-manual.json into the
 * proposal files, for paragraphs the automated rewrite held back.
 *
 *   npx tsx scripts/apply-manual-first-person.ts
 *
 * Touches proposal files only, not the CMS. Each edit must replace a paragraph
 * that is still held back and must itself be free of first person.
 */

import fs from 'node:fs';
import path from 'node:path';
import { findFirstPerson } from '../src/lib/first-person';

const DIR = path.resolve('data/rewrites/first-person');
const { edits } = JSON.parse(fs.readFileSync('data/rewrites/first-person-manual.json', 'utf-8'));

let applied = 0;
for (const e of edits) {
  const file = path.join(DIR, `${e.slug}.json`);
  const record = JSON.parse(fs.readFileSync(file, 'utf-8'));
  const field = record.fields[e.field];
  const check = field?.checks.find((c: any) => c.id === e.id);
  if (!check) throw new Error(`${e.slug}/${e.field}/${e.id}: no such paragraph in the proposal`);
  if (check.ok) { console.log(`· ${e.slug}/${e.field}/${e.id}: already applied`); continue; }
  const left = findFirstPerson(e.text);
  if (left.length) throw new Error(`${e.slug}/${e.field}/${e.id}: hand edit still has first person (${left.map((h) => h.match).join(', ')})`);
  // A held paragraph still carries its original text in the proposed HTML.
  const occurrences = field.proposed.split(`>${check.before}<`).length - 1;
  if (occurrences !== 1) throw new Error(`${e.slug}/${e.field}/${e.id}: original paragraph found ${occurrences} times`);
  field.proposed = field.proposed.replace(`>${check.before}<`, () => `>${e.text}<`);
  Object.assign(check, { after: e.text, ok: true, firstPersonLeft: [], review: [], handEdited: true });
  field.paragraphsRewritten = field.checks.filter((c: any) => c.ok).length;
  field.paragraphsHeldBack = field.checks.filter((c: any) => !c.ok).length;
  field.hitsAfter = findFirstPerson(field.proposed).length;
  fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n');
  applied++;
  console.log(`✓ ${e.slug}/${e.field}/${e.id}`);
}
console.log(`${applied} hand edit(s) folded into proposals`);
