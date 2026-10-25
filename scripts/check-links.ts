/**
 * Internal link checker for the built site.
 *
 *   npx tsx scripts/check-links.ts [--dist=dist]
 *
 * Every internal href and src in every built page must resolve to a file in
 * the build (a page, an asset, or something from public/), and a #fragment
 * must name an id on the target page. Links to retired comparisons count as
 * broken: nginx redirects them, but nothing on the site should rely on that.
 *
 * External links are not fetched — that would make the check slow and flaky —
 * but they are counted. Exits 1 on any broken link.
 */

import fs from 'node:fs';
import path from 'node:path';

const distArg = process.argv.find((a) => a.startsWith('--dist='))?.split('=')[1];
const DIST = path.resolve(process.cwd(), distArg ?? 'dist');
const SITE = 'https://pawlabs.org';

const retired = new Set<string>(
  (JSON.parse(fs.readFileSync('data/retired-comparisons.json', 'utf-8')).retired ?? []).map((r: any) => `/compare/${r.slug}`),
);

/** Served by nginx or the CMS rather than the static build. */
const SERVED_ELSEWHERE = [/^\/api\//, /^\/admin/, /^\/cdn-cgi\//];

const pages = fs.globSync(`${DIST}/**/*.html`);
const idsCache = new Map<string, Set<string>>();
const idsOf = (file: string) => {
  if (!idsCache.has(file)) {
    const html = fs.readFileSync(file, 'utf-8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file)!;
};

function resolve(urlPath: string): string | null {
  const clean = decodeURIComponent(urlPath).replace(/\/+$/, '') || '/';
  const candidates = [
    path.join(DIST, clean),
    path.join(DIST, clean, 'index.html'),
    path.join(DIST, `${clean}.html`),
  ];
  for (const c of candidates) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  return null;
}

const broken = new Map<string, string[]>();
let internal = 0;
let external = 0;
const note = (target: string, from: string) => {
  if (!broken.has(target)) broken.set(target, []);
  broken.get(target)!.push(from);
};

for (const file of pages) {
  const from = '/' + path.relative(DIST, file).replace(/index\.html$/, '').replace(/\/$/, '');
  const html = fs.readFileSync(file, 'utf-8')
    // Script bodies build URLs from variables; only real attributes count.
    .replace(/<script\b(?![^>]*application\/ld\+json)[\s\S]*?<\/script>/gi, '');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let link = m[1].replace(/&amp;|&#38;|&#x26;/g, '&');
    if (/^(mailto:|tel:|javascript:|data:)/.test(link)) continue;
    if (link.startsWith(SITE)) link = link.slice(SITE.length) || '/';
    if (/^(https?:)?\/\//.test(link)) { external++; continue; }
    if (link.startsWith('#')) {
      internal++;
      const id = decodeURIComponent(link.slice(1));
      if (id && !idsOf(file).has(id)) note(`${from}${link}`, from);
      continue;
    }
    if (!link.startsWith('/')) continue; // relative links are not used on this site
    internal++;
    const [beforeHash, hash] = link.split('#');
    const urlPath = beforeHash.split('?')[0];
    if (SERVED_ELSEWHERE.some((r) => r.test(urlPath))) continue;
    if (retired.has(urlPath.replace(/\/$/, ''))) { note(`${urlPath} (retired, redirects)`, from); continue; }
    const target = resolve(urlPath);
    if (!target) { note(urlPath, from); continue; }
    if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) note(`${urlPath}#${hash}`, from);
  }
}

console.log(`\n  links — ${pages.length} pages, ${internal} internal links checked, ${external} external not fetched`);
if (broken.size) {
  console.log(`  ${broken.size} broken target(s):`);
  for (const [target, froms] of [...broken].slice(0, 40)) {
    console.log(`    ${target}  ← ${froms.length} page(s), e.g. ${froms[0] || '/'}`);
  }
  process.exit(1);
}
console.log('  no broken internal links\n');
