/**
 * Validate the JSON-LD in the built site against what the page shows.
 *
 *   npx tsx scripts/check-structured-data.ts [--dist=dist] [--verbose]
 *
 * Structured data that describes content the reader cannot see is a manual-
 * action risk, so the checks are about agreement with the page, not just shape:
 *
 *   every page      each JSON-LD block parses; at most one BreadcrumbList,
 *                   positions run 1..n, its names match the visible trail
 *   /breeds/*       Article (headline, dates, author, publisher) and a FAQPage
 *                   whose every question and answer appears verbatim on the page
 *   /compare/*      Article with datePublished and dateModified; FAQPage, if
 *                   present, visible verbatim
 *   /<lang>/*       translated roundups: Article as for /compare/*;
 *                   translated calculators: as for /tools/*
 *   /tools/*        WebApplication or SoftwareApplication with name, category
 *                   and offers; FAQPage visible verbatim
 *
 * Exits 1 on any failure. Noindexed pages are skipped.
 */

import fs from 'node:fs';
import path from 'node:path';

const distArg = process.argv.find((a) => a.startsWith('--dist='))?.split('=')[1];
const DIST = path.resolve(process.cwd(), distArg ?? 'dist');
const verbose = process.argv.includes('--verbose');

const decode = (s: string) =>
  s
    .replace(/&#39;|&#x27;|&rsquo;|&lsquo;/g, '’')
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');

/** Comparable text: entities decoded, quotes unified, whitespace collapsed. */
const norm = (s: string) =>
  decode(s)
    .replace(/[‘’']/g, "'")
    .replace(/[“”"]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const visibleText = (html: string) =>
  norm(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      // Inline tags vanish without a gap ("<strong>x</strong>." stays "x.");
      // everything else is a word boundary.
      .replace(/<\/?(?:strong|em|b|i|a|span|sup|sub|code|abbr|mark)\b[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ' '),
  );

function blocks(html: string): { items: any[]; errors: string[] } {
  const items: any[] = [];
  const errors: string[] = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(m[1]);
      for (const item of Array.isArray(d) ? d : d['@graph'] ?? [d]) items.push(item);
    } catch (e) {
      errors.push(`invalid JSON-LD: ${(e as Error).message}`);
    }
  }
  return { items, errors };
}

const typeOf = (item: any): string[] => [].concat(item?.['@type'] ?? []);
const ofType = (items: any[], ...types: string[]) => items.filter((i) => typeOf(i).some((t) => types.includes(t)));

const fail: string[] = [];
const counts: Record<string, { pages: number; ok: number }> = {};
const tally = (kind: string, ok: boolean) => {
  counts[kind] ??= { pages: 0, ok: 0 };
  counts[kind].pages++;
  if (ok) counts[kind].ok++;
};

function checkFaq(url: string, items: any[], text: string, required: boolean): boolean {
  const faqs = ofType(items, 'FAQPage');
  if (!faqs.length) {
    if (required) fail.push(`${url}: no FAQPage`);
    return !required;
  }
  let ok = true;
  for (const faq of faqs) {
    for (const q of faq.mainEntity ?? []) {
      const name = String(q?.name ?? '');
      const answer = String(q?.acceptedAnswer?.text ?? '');
      if (!name || !answer) { fail.push(`${url}: FAQ entry missing question or answer`); ok = false; continue; }
      if (!text.includes(norm(name))) { fail.push(`${url}: FAQ question not visible: "${name.slice(0, 80)}"`); ok = false; }
      // Answers may contain markup in the page; compare the text.
      const answerText = visibleText(answer);
      if (!text.includes(answerText)) { fail.push(`${url}: FAQ answer not visible verbatim: "${answer.slice(0, 80)}"`); ok = false; }
    }
  }
  return ok;
}

function checkArticle(url: string, items: any[], fields: string[]): boolean {
  const articles = ofType(items, 'Article', 'NewsArticle', 'BlogPosting');
  if (!articles.length) { fail.push(`${url}: no Article`); return false; }
  const missing = fields.filter((f) => !articles[0][f]);
  if (missing.length) { fail.push(`${url}: Article missing ${missing.join(', ')}`); return false; }
  for (const f of ['datePublished', 'dateModified']) {
    if (articles[0][f] && Number.isNaN(Date.parse(articles[0][f]))) { fail.push(`${url}: Article ${f} is not a date`); return false; }
  }
  if (articles[0].datePublished && articles[0].dateModified && articles[0].dateModified < articles[0].datePublished) {
    fail.push(`${url}: Article dateModified is before datePublished`);
    return false;
  }
  return true;
}

function checkBreadcrumbs(url: string, items: any[], html: string): boolean {
  const lists = ofType(items, 'BreadcrumbList');
  if (lists.length > 1) { fail.push(`${url}: ${lists.length} BreadcrumbList blocks`); return false; }
  if (!lists.length) return true;
  const elements = lists[0].itemListElement ?? [];
  const positionsOk = elements.every((e: any, i: number) => e.position === i + 1);
  if (!positionsOk) { fail.push(`${url}: BreadcrumbList positions are not 1..n`); return false; }
  const missingItem = elements.slice(0, -1).some((e: any) => !e.item);
  if (missingItem) { fail.push(`${url}: BreadcrumbList item without a URL before the last position`); return false; }
  const trail = html.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0];
  if (trail) {
    const shown = visibleText(trail);
    for (const e of elements) {
      if (!shown.includes(norm(String(e.name)))) { fail.push(`${url}: breadcrumb "${e.name}" is not in the visible trail`); return false; }
    }
  }
  return true;
}

let pagesChecked = 0;
for (const file of fs.globSync(`${DIST}/**/index.html`)) {
  let url = '/' + path.relative(DIST, path.dirname(file)).replace(/\\/g, '/');
  if (url === '/.') url = '/';
  const html = fs.readFileSync(file, 'utf-8');
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  pagesChecked++;

  const { items, errors } = blocks(html);
  for (const e of errors) fail.push(`${url}: ${e}`);
  const text = visibleText(html);
  const crumbsOk = checkBreadcrumbs(url, items, html);

  if (/^\/breeds\/[^/]+$/.test(url)) {
    const ok = checkArticle(url, items, ['headline', 'datePublished', 'dateModified', 'author', 'publisher'])
      & +checkFaq(url, items, text, true) & +crumbsOk & +(ofType(items, 'BreadcrumbList').length === 1);
    if (!ofType(items, 'BreadcrumbList').length) fail.push(`${url}: no BreadcrumbList`);
    tally('breed', !!ok);
  } else if (/^\/compare\/[^/]+$/.test(url)) {
    const ok = checkArticle(url, items, ['headline', 'datePublished', 'dateModified', 'author', 'publisher'])
      & +checkFaq(url, items, text, false) & +crumbsOk & +(ofType(items, 'BreadcrumbList').length === 1);
    if (!ofType(items, 'BreadcrumbList').length) fail.push(`${url}: no BreadcrumbList`);
    tally('compare', !!ok);
  } else if (/^\/[a-z]{2}\/[^/]+$/.test(url) && ofType(items, 'Article').length) {
    // A roundup translated into another language (src/pages/<lang>/[slug].astro).
    const ok = checkArticle(url, items, ['headline', 'datePublished', 'dateModified', 'author', 'publisher', 'inLanguage'])
      & +checkFaq(url, items, text, false) & +crumbsOk & +(ofType(items, 'BreadcrumbList').length === 1);
    if (!ofType(items, 'BreadcrumbList').length) fail.push(`${url}: no BreadcrumbList`);
    tally('translated article', !!ok);
  } else if (/^\/tools\/[^/]+$/.test(url) || /^\/[a-z]{2}\/[^/]+$/.test(url)) {
    // Calculators, including the translated ones at /<language>/<slug>.
    const apps = ofType(items, 'WebApplication', 'SoftwareApplication');
    let ok = crumbsOk && ofType(items, 'BreadcrumbList').length === 1;
    if (!ofType(items, 'BreadcrumbList').length) fail.push(`${url}: no BreadcrumbList`);
    if (!apps.length) { fail.push(`${url}: no WebApplication/SoftwareApplication`); ok = false; }
    else {
      const missing = ['name', 'applicationCategory', 'offers'].filter((f) => !apps[0][f]);
      if (missing.length) { fail.push(`${url}: application missing ${missing.join(', ')}`); ok = false; }
    }
    ok = checkFaq(url, items, text, false) && ok;
    tally('tool', ok);
  } else {
    tally('other', crumbsOk);
  }
  if (verbose) console.log(`  ${url}: ${items.map((i) => typeOf(i).join('/')).join(', ')}`);
}

console.log(`\n  structured data — ${pagesChecked} indexable pages`);
for (const [kind, c] of Object.entries(counts)) console.log(`    ${kind.padEnd(8)} ${c.ok}/${c.pages} pass`);
if (fail.length) {
  console.log(`\n  ${fail.length} problem(s):`);
  for (const f of fail.slice(0, 40)) console.log(`    ${f}`);
  if (fail.length > 40) console.log(`    … and ${fail.length - 40} more`);
  process.exit(1);
}
console.log('  all checks passed\n');
