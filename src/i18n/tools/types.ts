/**
 * Everything a translated calculator page says, as data.
 *
 * The translated pages reuse the calculation modules in src/lib/tools — the
 * numbers come from the same code as the English pages — but those modules
 * return English sentences, so every sentence shown here comes from one of
 * these objects instead, looked up by the key the calculation returns
 * (a risk level, a life stage, a milestone's position).
 *
 * Deliberately absent: emergency phone numbers. The English page lists poison
 * lines it has checked for the US and UK; the translations say "your vet or
 * the nearest veterinary emergency service" rather than carry a number nobody
 * here has verified for that country.
 */

export type ToolKey = 'age' | 'puppy' | 'food' | 'chocolate' | 'pregnancy';

export interface Faq { q: string; a: string }
export interface Section { h: string; p?: string[]; sub?: { h: string; p: string[] }[]; list?: string[] }

interface PageText {
  /** URL segment after /<locale>/. */
  slug: string;
  /** <title>, without the site name. */
  title: string;
  description: string;
  h1: string;
  lede: string;
  /** Short name for the "more calculators" list. */
  short: string;
  intro: string[];
  /**
   * Optional longer explanation under the intro, translated from the English
   * page's own sections (no facts the English page does not carry). Each
   * section is a heading and paragraphs; `sub` adds third-level headings.
   * `sources` lists the references the English page links to.
   */
  sections?: Section[];
  sources?: { label: string; href: string }[];
  faqs: Faq[];
}

export interface LocaleStrings {
  code: string;
  /** BCP 47 tag for <html lang> and hreflang. */
  htmlLang: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  /** The language's own name, for language links. */
  name: string;

  common: {
    home: string;
    englishVersion: string;
    moreTools: string;
    faqTitle: string;
    medical: string;
    aboutSite: string;
    about: string;
    privacy: string;
    contact: string;
    inEnglish: string;
  };

  age: PageText & {
    ageLabel: string;
    sizeLabel: string;
    sizes: Record<'small' | 'medium' | 'large' | 'giant', string>;
    humanYears: string;
    stageLabel: string;
    stages: Record<'puppy' | 'adolescent' | 'adult' | 'mature' | 'senior', { label: string; note: string }>;
    tableTitle: string;
    colDog: string;
    colHuman: string;
  };

  puppy: PageText & {
    weightLabel: string;
    ageLabel: string;
    classLabel: string;
    classes: Record<'toy' | 'small' | 'medium' | 'large' | 'giant', string>;
    adult: string;
    range: string;
    grown: string;
    weeksLeft: string;
    confidence: Record<'low' | 'moderate' | 'good', string>;
  };

  food: PageText & {
    weightLabel: string;
    profileLabel: string;
    /** Keyed like PROFILES in src/lib/tools/calories.ts. */
    profiles: Record<string, { label: string; description: string; warning?: string }>;
    kcalLabel: string;
    kcalHint: string;
    perDay: string;
    range: string;
    grams: string;
    meals: string;
    perMeal: string;
    /** The feeding-by-weight table. `{kcal}` in the text is the assumed energy density. */
    byWeight: { h: string; p: string; weight: string; neutered: string; intact: string; puppy: string; gram: string; kcal: string; kg: string };
  };

  chocolate: PageText & {
    callFirst: string;
    weightLabel: string;
    typeLabel: string;
    /** Keyed like CHOCOLATE_TYPES in src/lib/tools/toxicity.ts. */
    types: Record<string, { label: string; note: string }>;
    amountLabel: string;
    amountHint: string;
    dose: string;
    doseUnit: string;
    total: string;
    totalUnit: string;
    signsStart: string;
    signsStartValue: string;
    whatToDo: string;
    watchFor: string;
    levels: Record<'monitor' | 'concerning' | 'serious' | 'critical', { headline: string; expected: string; action: string; signs: string[] }>;
    grapes: { title: string; headline: string; explanation: string; action: string; signs: string[]; timeline: string };
  };

  pregnancy: PageText & {
    dateLabel: string;
    basisLabel: string;
    bases: Record<'mating' | 'ovulation' | 'lh-surge', { label: string; description: string }>;
    due: string;
    window: string;
    dayOf: string;
    daysToGo: string;
    timelineTitle: string;
    dayWord: string;
    vetBadge: string;
    /** In the order calculatePregnancy returns them: twelve milestones. */
    milestones: { title: string; detail: string }[];
    redFlagsTitle: string;
    redFlags: string[];
  };
}
