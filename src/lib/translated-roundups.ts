/**
 * Hand-picked roundups translated into another language, served at
 * /<lang>/<slug>. Written by scripts/translate-roundup.ts into
 * data/translations/<lang>/<slug>.json, and read here at build time.
 *
 * Only roundups with evidence of demand in that language are translated —
 * see the script for why.
 */

import fs from 'node:fs';
import path from 'node:path';

export interface TranslatedRoundup {
  lang: string;
  slug: string;
  sourceSlug: string;
  sourceUpdatedAt: string;
  translatedAt: string;
  breedSlugs: string[];
  breedNames: { english: string; translated: string }[];
  title: string;
  summary: string;
  metaDescription: string;
  contentHtml: string;
  verdictHtml: string;
}

const ROOT = path.join(process.cwd(), 'data', 'translations');

let cache: TranslatedRoundup[] | null = null;

export function translatedRoundups(lang?: string): TranslatedRoundup[] {
  if (!cache) {
    cache = [];
    if (fs.existsSync(ROOT)) {
      for (const dir of fs.readdirSync(ROOT)) {
        const folder = path.join(ROOT, dir);
        if (!fs.statSync(folder).isDirectory()) continue;
        for (const file of fs.readdirSync(folder).filter((f) => f.endsWith('.json'))) {
          cache.push(JSON.parse(fs.readFileSync(path.join(folder, file), 'utf-8')) as TranslatedRoundup);
        }
      }
    }
  }
  return lang ? cache.filter((t) => t.lang === lang) : cache;
}

export const translatedPath = (t: TranslatedRoundup) => `/${t.lang}/${t.slug}`;

/** Translations of one English roundup, for its hreflang links. */
export function translationsOf(sourceSlug: string): TranslatedRoundup[] {
  return translatedRoundups().filter((t) => t.sourceSlug === sourceSlug);
}

/** Language names as written in that language, for the "also in" link. */
export const LANGUAGE_NAMES: Record<string, string> = { it: 'Italiano' };
