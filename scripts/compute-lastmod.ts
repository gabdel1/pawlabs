/**
 * Work out a real last-modified date for every URL, and write it to
 * data/lastmod.json for the sitemap to use.
 *
 *   npx tsx scripts/compute-lastmod.ts [--dry]
 *
 * @astrojs/sitemap stamps every entry with the moment the build ran. Since the
 * site rebuilds twice a week, that told Google all 261 pages changed on
 * Tuesday and again on Saturday — including breed profiles untouched for
 * months. A lastmod that is always "now" carries no information, and Google
 * discounts the signal when it does not match what it sees.
 *
 * Real dates come from three places:
 *   - breeds and comparisons: the CMS record's updatedAt (for breeds, no
 *     earlier than BREED_PROFILES_REVISED in src/lib/site.ts)
 *   - static pages and tools: the last git commit that touched the source file
 *   - index pages: the newest date among the things they list
 *
 * Runs in prebuild, before Astro reads it.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { withoutRetired } from '../src/lib/retired';
import { breedModified } from '../src/lib/site';
import { translatedRoundups, translatedPath } from '../src/lib/translated-roundups';
import { TRAIT_PAGES } from '../src/lib/trait-rankings';
import { LOCALES, TOOL_KEYS, localPath } from '../src/i18n/tools';

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const OUT = path.resolve(process.cwd(), 'data/lastmod.json');
const dry = process.argv.includes('--dry');

/** Last commit date for a source file, ISO 8601, or null if git knows nothing. */
function gitDate(file: string): string | null {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

/** Static routes whose date is the date their source file last changed. */
const STATIC_ROUTES: Record<string, string> = {
  '/': 'src/pages/index.astro',
  '/about': 'src/pages/about.astro',
  '/contact': 'src/pages/contact.astro',
  '/privacy': 'src/pages/privacy.astro',
  '/affiliate-disclosure': 'src/pages/affiliate-disclosure.astro',
  '/terms': 'src/pages/terms.astro',
  '/quiz': 'src/pages/quiz.astro',
  '/games/guess-the-breed': 'src/pages/games/guess-the-breed.astro',
  '/what-breed-is-my-dog': 'src/pages/what-breed-is-my-dog.astro',
  '/embed': 'src/pages/embed/index.astro',
  '/donate': 'src/pages/donate.astro',
  '/tools': 'src/pages/tools/index.astro',
  '/guides': 'src/pages/guides/index.astro',
  '/guides/dog-breeds-that-look-alike': 'src/pages/guides/dog-breeds-that-look-alike.astro',
  '/guides/dog-breeds-a-to-z': 'src/pages/guides/dog-breeds-a-to-z.astro',
  '/guides/puppy-first-year-plan': 'src/pages/guides/puppy-first-year-plan.astro',
  '/guides/most-popular-dog-breeds-by-year': 'src/pages/guides/most-popular-dog-breeds-by-year.astro',
  '/guides/westminster-winners-by-breed': 'src/pages/guides/westminster-winners-by-breed.astro',
  '/guides/dogs-and-fireworks': 'src/pages/guides/dogs-and-fireworks.astro',
  '/guides/dogs-scared-of-fireworks-by-breed': 'src/pages/guides/dogs-scared-of-fireworks-by-breed.astro',
  '/guides/dogs-scared-of-thunder-by-breed': 'src/pages/guides/dogs-scared-of-thunder-by-breed.astro',
  '/guides/zurich-and-new-york-dogs': 'src/pages/guides/zurich-and-new-york-dogs.astro',
  '/guides/hypoallergenic-dogs': 'src/pages/guides/hypoallergenic-dogs.astro',
  '/guides/anxious-dog-breeds': 'src/pages/guides/anxious-dog-breeds.astro',
  '/guides/christmas-foods-for-dogs': 'src/pages/guides/christmas-foods-for-dogs.astro',
};

const iso = (value: string | null | undefined): string | null => {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

const newest = (dates: (string | null)[]): string | null => {
  const valid = dates.filter((d): d is string => Boolean(d)).sort();
  return valid.length ? valid[valid.length - 1] : null;
};

async function main() {
  const map: Record<string, string> = {};

  // ── Static pages ──
  for (const [url, file] of Object.entries(STATIC_ROUTES)) {
    const d = gitDate(file);
    if (d) map[url] = d;
  }

  // ── Tools: the page itself, or the shared shell if that changed later ──
  const shellDate = gitDate('src/components/ToolPage.astro');
  for (const file of fs.readdirSync('src/pages/tools')) {
    if (!file.endsWith('.astro') || file === 'index.astro') continue;
    const slug = file.replace(/\.astro$/, '');
    const d = newest([gitDate(`src/pages/tools/${file}`), shellDate]);
    if (d) map[`/tools/${slug}`] = d;
  }

  // ── Translated roundups: the date they were translated ──
  for (const t of translatedRoundups()) {
    const d = iso(t.translatedAt);
    if (d) map[translatedPath(t)] = d;
  }

  // ── CMS content ──
  let breedDates: string[] = [];
  let comparisonDates: string[] = [];
  try {
    const [breedsRes, comparisonsRes] = await Promise.all([
      fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=0`, { signal: AbortSignal.timeout(15000) }),
      fetch(`${API}/comparisons?where[status][equals]=published&limit=500&depth=0`, { signal: AbortSignal.timeout(15000) }),
    ]);

    for (const b of (await breedsRes.json()).docs as Record<string, any>[]) {
      // The FAQ answers live in the repo, not the CMS, so a hand-edited answer
      // is a real change to the page that updatedAt would not show.
      const faqFile = `src/data/faqs/${b.slug}.json`;
      // breedModified() adds the floor for template-wide content changes, the
      // same date the page's own markup and byline use.
      const d = newest([breedModified(b.updatedAt), fs.existsSync(faqFile) ? iso(gitDate(faqFile)) : null]);
      if (d) {
        map[`/breeds/${b.slug}`] = d;
        breedDates.push(d);
      }
    }

    const comparisons = withoutRetired(
      ((await comparisonsRes.json()).docs as Record<string, any>[]).map((c) => ({ ...c, slug: c.slug })),
    );
    for (const c of comparisons) {
      const d = iso(c.updatedAt) ?? iso(c.publishedDate);
      if (d) {
        map[`/compare/${c.slug}`] = d;
        comparisonDates.push(d);
      }
    }
  } catch (e) {
    console.warn(`[lastmod] CMS unavailable (${(e as Error).message}); keeping any existing dates`);
    if (fs.existsSync(OUT)) {
      const previous = JSON.parse(fs.readFileSync(OUT, 'utf-8')).urls ?? {};
      for (const [k, v] of Object.entries(previous)) if (!map[k]) map[k] = v as string;
    }
  }

  // ── Index pages take the newest date of what they list ──
  const breedsIndex = newest(breedDates);
  if (breedsIndex) map['/breeds'] = breedsIndex;
  const compareIndex = newest(comparisonDates);
  if (compareIndex) map['/compare'] = compareIndex;

  // The rankings page is rebuilt from every breed's scores.
  const rankings = newest([gitDate('src/pages/data/breed-trait-rankings.astro'), breedsIndex]);
  if (rankings) map['/data/breed-trait-rankings'] = rankings;
  // Translated calculators: the strings file for that language, or the shared
  // component, whichever changed last.
  const localShell = newest([
    gitDate('src/components/local/LocalTool.astro'),
    gitDate('src/components/local/LocalToolPage.astro'),
  ]);
  for (const locale of LOCALES) {
    const d = newest([gitDate(`src/i18n/tools/${locale.code}.ts`), localShell]);
    for (const key of TOOL_KEYS) if (d) map[localPath(locale, key)] = d;
  }

  // …and so is each per-trait page under it.
  const traitPage = newest([gitDate('src/pages/data/breed-trait-rankings/[trait].astro'), breedsIndex]);
  for (const page of TRAIT_PAGES) {
    if (traitPage) map[`/data/breed-trait-rankings/${page.slug}`] = traitPage;
  }

  const payload = {
    updated: new Date().toISOString(),
    note: 'Generated by scripts/compute-lastmod.ts during prebuild. Real content dates for the sitemap; do not edit by hand.',
    count: Object.keys(map).length,
    urls: Object.fromEntries(Object.entries(map).sort()),
  };

  const distinctDays = new Set(Object.values(map).map((d) => d.slice(0, 10))).size;
  console.log(`[lastmod] ${Object.keys(map).length} URLs dated across ${distinctDays} distinct days`);

  if (dry) {
    console.log('[lastmod] --dry, not writing');
    return;
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(payload, null, 2) + '\n');
}

await main();
