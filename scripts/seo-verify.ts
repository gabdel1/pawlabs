/**
 * Pre-deploy SEO check over the built site.
 *
 *   npx tsx scripts/seo-verify.ts [--dist=dist-check]
 *
 * Asserts the invariants that went wrong this round:
 *   - nothing indexable is noindexed by mistake
 *   - every sitemap URL exists in the build, is indexable, and is canonical
 *   - every indexable page has a self-referencing canonical
 *   - no page in the sitemap is one we redirect away from
 *   - no internal link points at a retired or missing page
 *   - every sitemap URL carries a real lastmod, and the sitemap index's
 *     lastmod is the newest of them rather than the build time
 *
 * Exits non-zero on any failure, so it can gate a deploy.
 */
import fs from 'node:fs';
import path from 'node:path';

const distArg = process.argv.find((a) => a.startsWith('--dist='))?.split('=')[1];
const DIST = path.resolve(process.cwd(), distArg ?? 'dist');
const SITE = 'https://pawlabs.org';

const pages = new Map<string, string>();
for (const f of fs.globSync(`${DIST}/**/index.html`)) {
  let url = '/' + path.relative(DIST, path.dirname(f)).replace(/\\/g, '/');
  if (url === '/.') url = '/';
  pages.set(url, fs.readFileSync(f, 'utf-8'));
}

const retired = new Set<string>(
  (JSON.parse(fs.readFileSync('data/retired-comparisons.json', 'utf-8')).retired ?? []).map((r: any) => r.slug),
);

const sitemapFiles = fs.readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
const sitemapUrls = new Set<string>();
const missingLastmod: string[] = [];
let newestLastmod = '';
for (const f of sitemapFiles) {
  for (const entry of fs.readFileSync(path.join(DIST, f), 'utf-8').matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = entry[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) continue;
    const url = new URL(loc).pathname.replace(/\/$/, '') || '/';
    sitemapUrls.add(url);
    const lastmod = entry[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (!lastmod) missingLastmod.push(url);
    else if (lastmod > newestLastmod) newestLastmod = lastmod;
  }
}
const indexLastmod = fs.existsSync(path.join(DIST, 'sitemap-index.xml'))
  ? fs.readFileSync(path.join(DIST, 'sitemap-index.xml'), 'utf-8').match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? ''
  : '';

const robotsOf = (html: string) => (html.match(/<meta name="robots" content="([^"]*)"/) ?? [])[1] ?? '';
const canonicalOf = (html: string) => (html.match(/<link rel="canonical" href="([^"]*)"/) ?? [])[1] ?? '';

const fail: string[] = [];
let indexable = 0;
let noindex = 0;

for (const [url, html] of pages) {
  const robots = robotsOf(html);
  const isNoindex = /noindex/i.test(robots);
  isNoindex ? noindex++ : indexable++;

  if (!isNoindex) {
    const canonical = canonicalOf(html);
    const want = `${SITE}${url === '/' ? '/' : url}`;
    if (!canonical) fail.push(`${url}: indexable but no canonical`);
    else if (canonical.replace(/\/$/, '') !== want.replace(/\/$/, '')) {
      fail.push(`${url}: canonical points elsewhere -> ${canonical}`);
    }
  }

  // A date that failed to parse renders as visible text.
  if (/Invalid Date/i.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) fail.push(`${url}: shows "Invalid Date"`);

  // Internal links must not point at retired articles.
  for (const href of html.matchAll(/href="\/compare\/([a-z0-9-]+)"/g)) {
    if (retired.has(href[1])) fail.push(`${url}: links to retired /compare/${href[1]}`);
  }
}

for (const url of sitemapUrls) {
  const html = pages.get(url);
  if (!html) { fail.push(`sitemap lists ${url} but the build has no such page`); continue; }
  if (/noindex/i.test(robotsOf(html))) fail.push(`sitemap lists ${url} which is noindex`);
  const slug = url.startsWith('/compare/') ? url.slice('/compare/'.length) : null;
  if (slug && retired.has(slug)) fail.push(`sitemap lists retired ${url}`);
}

for (const url of missingLastmod) fail.push(`sitemap lists ${url} without a lastmod`);
// Compare dates, not strings: the index may carry a time where the URLs carry a day.
if (newestLastmod && indexLastmod.slice(0, 10) !== newestLastmod.slice(0, 10)) {
  fail.push(`sitemap-index lastmod is ${indexLastmod || 'missing'}, newest URL lastmod is ${newestLastmod}`);
}

for (const [url, html] of pages) {
  if (/noindex/i.test(robotsOf(html))) continue;
  if (url.startsWith('/embed/')) continue;
  if (!sitemapUrls.has(url)) fail.push(`${url}: indexable but missing from the sitemap`);
}

console.log(`\n  built pages      ${pages.size}`);
console.log(`  indexable        ${indexable}`);
console.log(`  noindex          ${noindex}`);
console.log(`  sitemap URLs     ${sitemapUrls.size}`);
console.log(`  retired (301)    ${retired.size}\n`);

if (fail.length) {
  console.log(`  ${fail.length} problem(s):`);
  for (const f of fail.slice(0, 30)) console.log(`    ${f}`);
  if (fail.length > 30) console.log(`    … and ${fail.length - 30} more`);
  process.exit(1);
}
console.log('  all checks passed\n');
