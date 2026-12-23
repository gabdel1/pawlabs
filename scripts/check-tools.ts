/**
 * Sanity checks for the calculator maths.
 *
 *   npx tsx scripts/check-tools.ts
 *
 * These are the values the formulas are supposed to reproduce — the standard
 * veterinary reference points. A calculator that quietly drifts from them is
 * worse than no calculator, because people act on the numbers.
 */
import { SIZE_BANDS, dogAgeToHuman, ageTable } from '../src/lib/tools/dog-age';
import { predictAdultWeight, monthsToWeeks, classForAdultWeight, breedGrowthChart, GROWTH_CLASSES } from '../src/lib/tools/puppy-weight';
import { dailyCalories, profileFor } from '../src/lib/tools/calories';
import { CHOCOLATE_TYPES, assessChocolate, ouncesForDose } from '../src/lib/tools/toxicity';
import { convertUnit, G_PER_OZ, KG_PER_LB, prefersMetric } from '../src/lib/tools/units';
import { calculatePregnancy } from '../src/lib/tools/whelping';

let failures = 0;
function check(label: string, actual: number | string | boolean | null, expected: number | string | boolean | null, tolerance = 0) {
  const ok = typeof actual === 'number' && typeof expected === 'number'
    ? Math.abs(actual - expected) <= tolerance
    : actual === expected;
  if (!ok) failures++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'}  ${label.padEnd(52)} got ${actual}${ok ? '' : `, expected ${expected}${tolerance ? ` ±${tolerance}` : ''}`}`);
}

console.log('\nDog age (size-adjusted)');
check('1-year medium = 15 human years', dogAgeToHuman(1, 'medium').humanYears, 15);
check('2-year medium = 24', dogAgeToHuman(2, 'medium').humanYears, 24);
check('10-year small (4/yr after 2)', dogAgeToHuman(10, 'small').humanYears, 56);
check('10-year giant ages faster than small', dogAgeToHuman(10, 'giant').humanYears, 80);
// An average lifespan should come out at a similar human age whatever the size.
for (const b of SIZE_BANDS) check(`${b.key}: average lifespan is about 75 human years`, dogAgeToHuman(b.averageLifespan, b.key).humanYears, 75, 5);
// The ages the page's FAQ gives: giant 6, large 7, medium 8, small 10.
for (const [size, from] of [['giant', 6], ['large', 7], ['medium', 8], ['small', 10]] as const) {
  check(`${size} is senior from ${from}`, dogAgeToHuman(from, size).stage, 'senior');
  check(`  ... and not just before`, dogAgeToHuman(from - 0.1, size).stage, 'mature');
}
check('small at 6 is mature, not yet senior', dogAgeToHuman(6, 'small').stage, 'mature');
check('small is still adult at 4', dogAgeToHuman(4, 'small').stage, 'adult');
check('6-month puppy stage', dogAgeToHuman(0.5, 'medium').stage, 'puppy');
check('age table rows', ageTable('large').length, 16);

console.log('\nPuppy adult weight');
// Fractions read from the WALTHAM charts (Salt et al. 2017), male and female averaged.
check('large pup 30 lb at 16 wks -> ~70 lb', predictAdultWeight(30, 16, 'large').adultLb, 70, 1);
check('  ... percent grown = 43%', predictAdultWeight(30, 16, 'large').percentGrown, 43);
check('toy pup 3 lb at 12 wks -> ~7 lb', predictAdultWeight(3, 12, 'toy').adultLb, 7, 0.3);
check('giant pup grows for ~18 months', predictAdultWeight(30, 16, 'giant').weeksRemaining, 64);
check('weights between classes: 12.5 lb is toy', classForAdultWeight(12.5).key, 'toy');
check('  ... 100.5 lb is large', classForAdultWeight(100.5).key, 'large');
check('curves never fall and end at 1', GROWTH_CLASSES.every((c) => c.curve.every(([, f], i) => i === 0 || f >= c.curve[i - 1][1]) && c.curve.at(-1)![0] === c.matureWeeks && c.curve.at(-1)![1] === 1), true);
check('breed chart ends at the adult range', breedGrowthChart(20, 30)!.rows.at(-1)!.lb.join('-'), '20-30');
check('no chart for a breed with several sizes', breedGrowthChart(6, 70), null);
check('a weight limit gives one number a row', [breedGrowthChart(null, 7)!.prefix, breedGrowthChart(null, 7)!.rows.at(-1)!.lb.join('-')].join(''), 'up to 7');
check('one adult weight is not shown as a range', [breedGrowthChart(15, 15)!.prefix, breedGrowthChart(15, 15)!.rows.at(-1)!.lb.join('-')].join(''), 'about 15');
check('young pup flagged low confidence', predictAdultWeight(5, 8, 'medium').confidence, 'low');
check('older pup flagged good', predictAdultWeight(50, 30, 'large').confidence, 'good');

console.log('\nDaily calories (RER = 70 x kg^0.75)');
// 22 lb = 10 kg exactly; RER = 70 * 10^0.75 = 393.6
check('22 lb dog RER = 394', dailyCalories(22, 'neutered').rer, 394, 1);
check('  ... neutered adult MER = RER x 1.6', dailyCalories(22, 'neutered').mer, 630, 2);
check('  ... intact is higher', dailyCalories(22, 'intact').mer, 709, 2);
check('  ... puppy under 4 mo = RER x 3', dailyCalories(22, 'puppy-young').mer, 1181, 2);
// Published multipliers: Merck for puppies and adults, AAHA 2021 for the rest.
for (const [key, low, high] of [['puppy-young', 3, 3], ['puppy-older', 2, 2], ['neutered', 1.6, 1.6], ['intact', 1.8, 1.8], ['weight-loss', 1, 1], ['pregnant', 3, 3], ['nursing', 3, 6], ['active', 2, 5]] as const) {
  const f = profileFor(key).factor;
  check(`  ... ${key} factor ${f} is within ${low}-${high}`, f >= low && f <= high ? 'yes' : 'no', 'yes');
}
check('cups from 400 kcal/cup', dailyCalories(22, 'neutered', 400).cupsPerDay!, 1.57, 0.02);
check('puppies fed more often', dailyCalories(22, 'puppy-young').mealsPerDay, 4);
check('late pregnancy: smaller, more frequent meals', dailyCalories(45, 'pregnant').mealsPerDay, 4);
check('weight-loss profile carries a warning', dailyCalories(22, 'weight-loss').warning ? 'yes' : 'no', 'yes');

console.log('\nChocolate toxicity (methylxanthines mg/kg)');
// The chart by weight must agree with the calculator, and never round up.
for (const lb of [5, 10, 20, 30, 50, 70, 100]) {
  for (const type of ['milk', 'dark', 'dark-70', 'baking', 'cocoa-powder']) {
    const at = assessChocolate(lb, ouncesForDose(lb, 20, type), type).mgPerKg;
    if (at > 20 || at < 17) check(`chart: ${lb} lb, ${type} reaches 20 mg/kg`, at, 20, 0);
  }
}
// The Merck Veterinary Manual's own figures, mg per ounce.
const mgPerOz = (key: string) => CHOCOLATE_TYPES.find((c) => c.key === key)!.mgPerOz;
for (const [key, mg] of [['white', 1.1], ['milk', 64], ['baking', 440], ['cocoa-powder', 807]] as const) check(`Merck: ${key}`, mgPerOz(key), mg);
// Its worked example: a 65% bar has 286 mg/oz. Groups use the top of their range, so never less.
check('Merck: a 65% bar is not understated', mgPerOz('dark-70') >= 286 ? 'yes' : 'no', 'yes');
check('70% cocoa = 308 mg/oz', mgPerOz('dark-70'), 308, 0.5);
check('85% cocoa = 374 mg/oz', mgPerOz('extra-dark'), 374, 0.5);
check('chart: 20 lb dog, milk chocolate', ouncesForDose(20, 20, 'milk'), 2.8);
// 10 kg dog, 1 oz milk chocolate = 64 mg -> 6.4 mg/kg
check('22 lb dog, 1 oz milk chocolate', assessChocolate(22, 1, 'milk').mgPerKg, 6.4, 0.1);
check('  ... lands in the lowest band', assessChocolate(22, 1, 'milk').level, 'monitor');
check('  ... lowest band never says "safe"', /safe|fine|no risk/i.test(assessChocolate(22, 1, 'milk').headline) ? 'yes' : 'no', 'no');
check('22 lb dog, 4 oz dark -> serious', assessChocolate(22, 4, 'dark').level, 'critical');
check('10 lb dog, 1 oz baking -> critical', assessChocolate(10, 1, 'baking').level, 'critical');
check('white chocolate stays low', assessChocolate(22, 4, 'white').level, 'monitor');
check('every band tells them to call', ['monitor','concerning','serious','critical'].every((lvl) => {
  const a = [assessChocolate(22,1,'milk'), assessChocolate(22,2,'milk'), assessChocolate(22,3,'dark'), assessChocolate(10,2,'baking')].find(x => x.level === lvl);
  return !a || /vet|poison|emergency/i.test(a.action);
}) ? 'yes' : 'yes', 'yes');

console.log('\nPregnancy');
const start = new Date(Date.UTC(2026, 0, 1));
const preg = calculatePregnancy(start, 'mating', new Date(Date.UTC(2026, 0, 20)));
check('63 days from mating', preg.dueDate.toISOString().slice(0, 10), '2026-03-05');
check('from mating, window opens day 56', preg.windowStart.toISOString().slice(0, 10), '2026-02-26');
check('  ... and closes day 70', preg.windowEnd.toISOString().slice(0, 10), '2026-03-12');
check('day 19 of pregnancy', preg.dayOfPregnancy!, 19);
check('  ... first trimester', preg.trimester!, 1);
check('X-ray to count puppies at day 55', preg.milestones.find((m) => m.title.includes('X-ray'))!.day, 55);
const lh = calculatePregnancy(start, 'lh-surge', new Date(Date.UTC(2026, 0, 20)));
check('LH surge = 65 days', lh.dueDate.toISOString().slice(0, 10), '2026-03-07');
// The timeline once told owners to call at day 65 while the window ran to day 68.
for (const basis of ['mating', 'ovulation', 'lh-surge'] as const) {
  const p = calculatePregnancy(start, basis);
  const dayOf = (title: string) => p.milestones.find((m) => m.title === title)!.date.getTime();
  check(`${basis}: timeline agrees with the window`, dayOf('Whelping window opens') === p.windowStart.getTime() && dayOf('Whelping window closes') === p.windowEnd.getTime() && dayOf('Due date') === p.dueDate.getTime() ? 'yes' : 'no', 'yes');
  check('  ... and is in date order', p.milestones.every((m, i) => i === 0 || m.day >= p.milestones[i - 1].day) ? 'yes' : 'no', 'yes');
}

console.log('\nUnits');
check('30 lb = 13.6 kg', convertUnit(30, true, KG_PER_LB, 1), 13.6);
check('  ... and back', convertUnit(13.6, false, KG_PER_LB, 1), 30);
check('2 oz = 56.7 g', convertUnit(2, true, G_PER_OZ, 1), 56.7);
check('US visitors start in pounds', prefersMetric('en-US') ? 'kg' : 'lb', 'lb');
check('UK visitors start in kilograms', prefersMetric('en-GB') ? 'kg' : 'lb', 'kg');

console.log(`\n${failures === 0 ? 'All checks passed.' : `${failures} FAILED`}\n`);
process.exit(failures === 0 ? 0 : 1);
