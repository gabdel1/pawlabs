/**
 * Render first-person rewrite proposals as a word-level before/after page.
 *
 *   npx tsx scripts/diff-first-person-rewrites.ts --slugs=cavalier-king-charles-spaniel,harrier --out=diff.html
 *   npx tsx scripts/diff-first-person-rewrites.ts --all --out=diff.html
 *
 * Only edited paragraphs are shown; deletions in red, insertions in green.
 * Held-back paragraphs (unchanged, with the reason) are listed too.
 */

import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('data/rewrites/first-person');
const args = process.argv.slice(2);
const slugs = args.find((a) => a.startsWith('--slugs='))?.split('=')[1]?.split(',');
const out = args.find((a) => a.startsWith('--out='))?.split('=')[1] ?? 'first-person-diff.html';
const files = slugs
  ? slugs.map((s) => `${s}.json`)
  : args.includes('--all')
    ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort()
    : (console.error('pass --slugs=a,b or --all'), process.exit(1));

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/** Word-level diff by longest common subsequence. */
function diffWords(a: string, b: string): string {
  const x = a.split(/(\s+)/);
  const y = b.split(/(\s+)/);
  const dp = Array.from({ length: x.length + 1 }, () => new Uint32Array(y.length + 1));
  for (let i = x.length - 1; i >= 0; i--)
    for (let j = y.length - 1; j >= 0; j--)
      dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const parts: string[] = [];
  let i = 0;
  let j = 0;
  while (i < x.length && j < y.length) {
    if (x[i] === y[j]) { parts.push(esc(x[i])); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { parts.push(`<del>${esc(x[i])}</del>`); i++; }
    else { parts.push(`<ins>${esc(y[j])}</ins>`); j++; }
  }
  while (i < x.length) parts.push(`<del>${esc(x[i++])}</del>`);
  while (j < y.length) parts.push(`<ins>${esc(y[j++])}</ins>`);
  return parts.join('').replace(/<\/del><del>/g, '').replace(/<\/ins><ins>/g, '');
}

const sections: string[] = [];
let edited = 0;
let held = 0;
for (const file of files) {
  const r = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf-8'));
  const blocks: string[] = [];
  for (const [field, f] of Object.entries<any>(r.fields)) {
    for (const c of f.checks) {
      if (c.ok) {
        edited++;
        const after = plain(c.after);
        blocks.push(
          `<div class="para"><div class="meta">${field} · paragraph ${c.id}${after ? '' : ' · <b>removed entirely</b>'}</div><p>${diffWords(plain(c.before), after)}</p></div>`,
        );
      } else {
        held++;
        const reasons = [...c.firstPersonLeft.map((m: string) => `first person: ${m}`), ...c.numbersAdded.map((n: string) => `new number ${n}`), ...c.review];
        blocks.push(`<div class="para held"><div class="meta">${field} · paragraph ${c.id} · <b>held back, unchanged</b>: ${esc(reasons.join('; '))}</div><p>${esc(plain(c.before))}</p></div>`);
      }
    }
  }
  const stats = Object.entries<any>(r.fields)
    .map(([field, f]) => `${field}: ${f.hitsBefore} → ${f.hitsAfter} first-person hits, ${f.paragraphsRewritten}/${f.paragraphsAffected} paragraphs edited`)
    .join(' · ');
  sections.push(`<section><h2>${esc(r.breed)}</h2><p class="stats">${esc(stats)}</p>${blocks.join('')}</section>`);
}

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>First-person rewrites — before and after</title>
<style>
  :root { --bg:#fbfaf7; --ink:#1d2321; --muted:#5f6b66; --del:#fde2e1; --delink:#9b1c1c; --ins:#dcf5e8; --insink:#14532d; --line:#e6e3dc; }
  @media (prefers-color-scheme: dark) { :root { --bg:#151918; --ink:#e7ece9; --muted:#9aa6a1; --del:#4a1f1f; --delink:#ffb4b4; --ins:#173826; --insink:#a7f3c9; --line:#2b312f; } }
  body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.65 Georgia, serif; }
  main { max-width: 760px; margin: 0 auto; padding: 32px 16px 80px; }
  h1 { font: 700 26px/1.2 system-ui, sans-serif; margin: 0 0 6px; }
  h2 { font: 700 20px/1.3 system-ui, sans-serif; margin: 48px 0 4px; }
  .intro, .stats, .meta { font: 13px/1.5 system-ui, sans-serif; color: var(--muted); }
  .para { border-top: 1px solid var(--line); padding: 14px 0; }
  .para p { margin: 6px 0 0; }
  del { background: var(--del); color: var(--delink); text-decoration: line-through; }
  ins { background: var(--ins); color: var(--insink); text-decoration: none; }
  .held p { color: var(--muted); }
</style></head><body><main>
<h1>First-person rewrites — before and after</h1>
<p class="intro">Only paragraphs that contained first person are shown. Struck-through red is removed; green is added. Every other paragraph on the page is unchanged. ${edited} paragraphs edited, ${held} held back.</p>
${sections.join('\n')}
</main></body></html>
`;
fs.writeFileSync(out, html);
console.log(`wrote ${out}: ${files.length} breed(s), ${edited} edited paragraph(s), ${held} held back`);
