/**
 * The translated calculators: which languages exist, and how their pages are
 * addressed and cross-linked.
 */
import { es } from './es';
import { de } from './de';
import { fr } from './fr';
import { pt } from './pt';
import { he } from './he';
import { it } from './it';
import type { LocaleStrings, ToolKey } from './types';

export type { LocaleStrings, ToolKey } from './types';

/**
 * In right-to-left text a range such as "6–12" displays as "12–6": the dash is
 * direction-neutral, so the two numbers are laid out right to left. Wrapping
 * the range in a left-to-right isolate (U+2066 … U+2069) keeps it in the order
 * it was written. Applied to every string of a right-to-left locale, so the
 * strings file itself stays readable.
 */
const RANGE = /\d+(?:[.,]\d+)?\s?[–-]\s?\d+(?:[.,]\d+)?/g;
export const ltrIsolate = (text: string) => `\u2066${text}\u2069`;

function isolateRanges<T>(value: T, key = ''): T {
  if (typeof value === 'string') return (key === 'slug' ? value : value.replace(RANGE, ltrIsolate)) as T;
  if (Array.isArray(value)) return value.map((v) => isolateRanges(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, isolateRanges(v, k)])) as T;
  }
  return value;
}

export const LOCALES: LocaleStrings[] = [es, de, fr, pt, it, he].map((l) => (l.dir === 'rtl' ? isolateRanges(l) : l));

export const TOOL_KEYS: ToolKey[] = ['age', 'puppy', 'food', 'chocolate', 'pregnancy'];

/** The English page each translated calculator corresponds to. */
export const ENGLISH_SLUG: Record<ToolKey, string> = {
  age: 'dog-age-calculator',
  puppy: 'puppy-weight-calculator',
  food: 'dog-food-calculator',
  chocolate: 'dog-chocolate-toxicity-calculator',
  pregnancy: 'dog-pregnancy-calculator',
};

export const toolKeyForEnglishSlug = (slug: string): ToolKey | undefined =>
  TOOL_KEYS.find((k) => ENGLISH_SLUG[k] === slug);

export const localPath = (locale: LocaleStrings, key: ToolKey) => `/${locale.code}/${locale[key].slug}`;

/** hreflang set for one calculator: English (also x-default) plus every translation. */
export function alternatesFor(key: ToolKey): { hreflang: string; href: string }[] {
  const english = `/tools/${ENGLISH_SLUG[key]}`;
  return [
    { hreflang: 'en', href: english },
    ...LOCALES.map((l) => ({ hreflang: l.htmlLang, href: localPath(l, key) })),
    { hreflang: 'x-default', href: english },
  ];
}
