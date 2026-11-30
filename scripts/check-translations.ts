/**
 * Check the translated calculators against the code they sit on.
 *
 *   npx tsx scripts/check-translations.ts
 *
 * The translated pages look sentences up by the keys the calculation modules
 * return. The build does not type-check, so a missing key would only show as a
 * blank or a crash in someone's browser. This asserts, for every language:
 * every key the modules can return has a sentence, nothing is left empty, the
 * slugs are unique, and the calculators give the same numbers as the English
 * ones for a few sample inputs.
 */

import { LOCALES, TOOL_KEYS } from '../src/i18n/tools';
import { PROFILES } from '../src/lib/tools/calories';
import { CHOCOLATE_TYPES, assessChocolate } from '../src/lib/tools/toxicity';
import { BASES, calculatePregnancy } from '../src/lib/tools/whelping';
import { GROWTH_CLASSES, predictAdultWeight } from '../src/lib/tools/puppy-weight';
import { SIZE_BANDS, dogAgeToHuman } from '../src/lib/tools/dog-age';

const problems: string[] = [];
const sameKeys = (where: string, have: object, want: string[]) => {
  const got = Object.keys(have).sort().join(',');
  if (got !== [...want].sort().join(',')) problems.push(`${where}: keys are [${got}], expected [${[...want].sort().join(',')}]`);
};

/** Every string anywhere in the object must have content. */
function noEmpty(where: string, value: unknown) {
  if (typeof value === 'string') { if (!value.trim()) problems.push(`${where}: empty string`); return; }
  if (Array.isArray(value)) { value.forEach((v, i) => noEmpty(`${where}[${i}]`, v)); return; }
  if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) noEmpty(`${where}.${k}`, v);
}

const milestoneCount = calculatePregnancy(new Date('2026-01-01T00:00:00Z'), 'mating').milestones.length;
const allSlugs = new Set<string>();

for (const l of LOCALES) {
  const at = (s: string) => `${l.code}.${s}`;
  noEmpty(l.code, l);
  for (const key of TOOL_KEYS) {
    const path = `/${l.code}/${l[key].slug}`;
    if (allSlugs.has(path)) problems.push(`${path}: duplicate`);
    allSlugs.add(path);
    if (!/^[a-z0-9-]+$/.test(l[key].slug)) problems.push(`${path}: slug must be lowercase ASCII`);
    if (l[key].faqs.length < 3) problems.push(at(`${key}.faqs: fewer than 3`));
    if (l[key].description.length > 300) problems.push(at(`${key}.description: ${l[key].description.length} chars`));
  }
  sameKeys(at('age.sizes'), l.age.sizes, SIZE_BANDS.map((b) => b.key));
  sameKeys(at('age.stages'), l.age.stages, ['puppy', 'adolescent', 'adult', 'mature', 'senior']);
  sameKeys(at('puppy.classes'), l.puppy.classes, GROWTH_CLASSES.map((c) => c.key));
  sameKeys(at('puppy.confidence'), l.puppy.confidence, ['low', 'moderate', 'good']);
  sameKeys(at('food.profiles'), l.food.profiles, PROFILES.map((p) => p.key));
  for (const p of PROFILES) {
    if (!!p.warning !== !!l.food.profiles[p.key]?.warning) problems.push(at(`food.profiles.${p.key}: warning ${p.warning ? 'missing' : 'not in the English tool'}`));
  }
  sameKeys(at('chocolate.types'), l.chocolate.types, CHOCOLATE_TYPES.map((c) => c.key));
  sameKeys(at('chocolate.levels'), l.chocolate.levels, ['monitor', 'concerning', 'serious', 'critical']);
  sameKeys(at('pregnancy.bases'), l.pregnancy.bases, BASES.map((b) => b.key));
  if (l.pregnancy.milestones.length !== milestoneCount) problems.push(at(`pregnancy.milestones: ${l.pregnancy.milestones.length}, the calculation returns ${milestoneCount}`));
  // The dose thresholds are the facts most worth getting right in every language.
  for (const [level, mg] of [['concerning', '20'], ['serious', '40'], ['critical', '60']] as const) {
    if (!l.chocolate.levels[level].expected.includes(mg)) problems.push(at(`chocolate.levels.${level}.expected: does not mention ${mg} mg/kg`));
  }
  if (!l.pregnancy.lede.includes('63')) problems.push(at('pregnancy.lede: does not mention 63 days'));
}

// The metric conversions the translated pages do on the way in.
const LB_PER_KG = 2.20462;
const OZ_PER_G = 0.035274;
const milk100gFor15kg = assessChocolate(15 * LB_PER_KG, 100 * OZ_PER_G, 'milk');
const expected = (100 * OZ_PER_G * 64) / 15; // 58 mg theobromine + 6 mg caffeine per ounce
if (Math.abs(milk100gFor15kg.mgPerKg - expected) > 0.2) problems.push(`chocolate: 100 g milk for 15 kg gave ${milk100gFor15kg.mgPerKg} mg/kg, expected ${expected.toFixed(1)}`);
if (assessChocolate(5 * LB_PER_KG, 100 * OZ_PER_G, 'dark').level !== 'critical') problems.push('chocolate: 100 g dark for a 5 kg dog should be critical');
if (dogAgeToHuman(1, 'medium').humanYears !== 15) problems.push('age: a one-year-old should be 15');
if (predictAdultWeight(5 * LB_PER_KG, 12, 'medium').adultLb / LB_PER_KG < 5) problems.push('puppy: adult weight below current weight');

console.log(`\n  translations — ${LOCALES.length} languages × ${TOOL_KEYS.length} calculators = ${allSlugs.size} pages`);
if (problems.length) {
  for (const p of problems) console.log(`    ${p}`);
  process.exit(1);
}
console.log('  all keys present, nothing empty, sample calculations agree\n');
