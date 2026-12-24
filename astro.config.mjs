// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { LOCALES, TOOL_KEYS, localPath } from './src/i18n/tools/index.ts';

/**
 * Comparison slugs held back from search, written by scripts/compute-noindex.ts
 * during prebuild. Read here so the sitemap agrees with the noindex tag the
 * page itself emits — submitting a noindexed URL is a contradiction Google
 * reports as an error.
 */
/**
 * Real last-modified dates, written by scripts/compute-lastmod.ts in prebuild.
 *
 * Without this the sitemap integration stamps every URL with the build time,
 * so a twice-weekly rebuild claimed all 261 pages changed twice a week —
 * including breed profiles untouched for months. A lastmod that is always
 * "now" tells Google nothing and gets discounted.
 */
const lastmodByUrl = (() => {
  try {
    return JSON.parse(fs.readFileSync('data/lastmod.json', 'utf-8')).urls ?? {};
  } catch {
    return {};
  }
})();

/**
 * The sitemap index's own lastmod: the newest real content date. The option
 * defaulted to the build time, so the index claimed a change on every rebuild
 * whether or not anything had changed.
 */
const newestLastmod = Object.values(lastmodByUrl).sort().at(-1);

/**
 * /donate is only a real page once wallet addresses are configured
 * (data/donate.json). Until then it carries noindex and stays out of here.
 */
const donateEnabled = (() => {
  try {
    const d = JSON.parse(fs.readFileSync('data/donate.json', 'utf-8'));
    return Boolean(String(d.btc ?? '').trim() || String(d.sol ?? '').trim());
  } catch {
    return false;
  }
})();

/**
 * Each breed page's photo, listed in the sitemap so Google Images sends
 * visitors to the page rather than the bare file. Written by
 * scripts/compute-sitemap-images.ts during prebuild; empty if missing.
 */
const sitemapImages = (() => {
  try {
    return JSON.parse(fs.readFileSync('data/sitemap-images.json', 'utf-8'));
  } catch {
    return {};
  }
})();

const noindexedComparisons = new Set(
  (() => {
    try {
      return JSON.parse(fs.readFileSync('data/noindex-comparisons.json', 'utf-8')).slugs ?? [];
    } catch {
      return [];
    }
  })(),
);
import tailwindcss from '@tailwindcss/vite';

/** Whole sections held back from search; see data/noindex-sections.json and src/lib/noindex.ts. */
const noindexSections = (() => {
  try {
    return JSON.parse(fs.readFileSync('data/noindex-sections.json', 'utf-8'));
  } catch {
    return {};
  }
})();
// Exact paths of the translated calculators, from the same list the pages are built from.
const LOCAL_TOOL_PATHS = new Set(LOCALES.flatMap((l) => TOOL_KEYS.map((k) => localPath(l, k))));
const isLocalToolPage = (page) => LOCAL_TOOL_PATHS.has(new URL(page).pathname.replace(/\/+$/, ''));

// https://astro.build/config
export default defineConfig({
  site: 'https://pawlabs.org',
  output: 'static',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      // Used for the sitemap index only; serialize() sets each URL's own date.
      lastmod: newestLastmod ? new Date(newestLastmod) : undefined,
      filter: (page) =>
        !page.includes('/admin') &&
        !page.includes('/api') &&
        // Everything *under* /embed is machinery — the widget itself carries
        // noindex and must not compete with real pages. /embed (the generator)
        // stays in: it is a normal indexable landing page.
        !/\/embed\/.+/.test(page) &&
        // Quiz result pages carry noindex — a sitemap must never advertise a
        // URL we are asking search engines to drop.
        !page.includes('/quiz/result/') &&
        // Same for the per-breed noise cards: made to be shared, not searched for.
        !page.includes('/noise-fear/') &&
        !/\/what-breed-is-my-dog\/[^/]+/.test(page) &&
        (donateEnabled || !/\/donate\/?$/.test(page)) &&
        // Low-demand comparisons carry noindex; keep them out of the sitemap too.
        ![...noindexedComparisons].some((slug) => page.includes(`/compare/${slug}`)) &&
        !(noindexSections.traitRankingPages === true && /\/data\/breed-trait-rankings\/[^/]+\/?$/.test(page)) &&
        !(noindexSections.localToolPages === true && isLocalToolPage(page)),
      /**
       * Strip trailing slashes so sitemap URLs match the canonical tags the
       * pages actually emit (Layout.astro builds those without one).
       *
       * When they disagree, Google fetches the sitemap URL, reads a canonical
       * pointing somewhere else, and drops the submitted URL — which shows up
       * in the Pages report as "Alternate page with proper canonical tag".
       *
       * The homepage keeps its slash, because its canonical is the bare origin
       * with a trailing slash.
       */
      serialize(item) {
        const url = new URL(item.url);
        // Prefer the real content date; drop the field entirely rather than
        // publish the build timestamp, which is worse than no answer.
        const key = url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '');
        const known = lastmodByUrl[key];
        if (known) item.lastmod = known;
        else delete item.lastmod;
        if (url.pathname !== '/') {
          url.pathname = url.pathname.replace(/\/+$/, '');
        }
        item.url = url.toString();
        const images = sitemapImages[key];
        if (images?.length) item.img = images.map((i) => ({ url: i.url }));
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    // Inline small stylesheets for faster rendering
    inlineStylesheets: 'auto',
  },
});