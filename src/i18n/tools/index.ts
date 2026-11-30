/**
 * The translated calculators: which languages exist, and how their pages are
 * addressed and cross-linked.
 */
import { es } from './es';
import { de } from './de';
import { fr } from './fr';
import { pt } from './pt';
import { he } from './he';
import type { LocaleStrings, ToolKey } from './types';

export type { LocaleStrings, ToolKey } from './types';

export const LOCALES: LocaleStrings[] = [es, de, fr, pt, he];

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
