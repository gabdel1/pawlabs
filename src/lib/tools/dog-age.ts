/**
 * Dog age in human years, adjusted for size.
 *
 * The "multiply by seven" rule is wrong in both directions: it badly
 * underestimates the first two years, when a dog reaches full physical and
 * sexual maturity, and it ignores that a Great Dane is geriatric at eight
 * while a Chihuahua is middle-aged.
 *
 * The American Veterinary Medical Association's guideline, as quoted by the AKC,
 * is 15 human years for the first year, about 9 for the second and about 5 for
 * each year after, for a medium dog. The rates for other sizes follow PetMD's
 * vet-written ranges: small 4, large 5-6, giant 7-8. Large dogs age faster at every stage after
 * puberty — the reason a 10-year-old Great Dane and a 10-year-old Yorkshire
 * Terrier are not the same animal.
 *
 * It is a rule of thumb, not a measurement, and the page says so.
 */

export type SizeKey = 'small' | 'medium' | 'large' | 'giant';

export interface SizeBand {
  key: SizeKey;
  label: string;
  /** Adult weight range in pounds, for picking the right band. */
  weightRange: string;
  minLb: number;
  maxLb: number;
  /** Human years added per dog year after the second birthday. */
  yearlyRate: number;
  /**
   * Average life expectancy at birth in years, from 13 million US dogs (Montoya
   * et al. 2023, Frontiers in Veterinary Science). Its size groups are close to
   * these but not identical: it splits small and medium at 11 kg, not 9.
   */
  averageLifespan: number;
  /** Age in years from which this size is called senior. The page's FAQ quotes these. */
  seniorFrom: number;
}

export const SIZE_BANDS: SizeBand[] = [
  { key: 'small', label: 'Small', weightRange: 'up to 20 lb', minLb: 0, maxLb: 20, yearlyRate: 4, averageLifespan: 13.5, seniorFrom: 10 },
  { key: 'medium', label: 'Medium', weightRange: '21–50 lb', minLb: 21, maxLb: 50, yearlyRate: 5, averageLifespan: 12.7, seniorFrom: 8 },
  { key: 'large', label: 'Large', weightRange: '51–100 lb', minLb: 51, maxLb: 100, yearlyRate: 5.5, averageLifespan: 11.5, seniorFrom: 7 },
  { key: 'giant', label: 'Giant', weightRange: 'over 100 lb', minLb: 101, maxLb: 250, yearlyRate: 7, averageLifespan: 9.5, seniorFrom: 6 },
];

export function bandFor(key: SizeKey): SizeBand {
  return SIZE_BANDS.find((b) => b.key === key) ?? SIZE_BANDS[1];
}

/** Map a weight in pounds to its size band. */
export function bandForWeight(lb: number): SizeBand {
  return SIZE_BANDS.find((b) => lb >= b.minLb && lb <= b.maxLb) ?? SIZE_BANDS[SIZE_BANDS.length - 1];
}

export type LifeStage = 'puppy' | 'adolescent' | 'adult' | 'mature' | 'senior';

export interface AgeResult {
  /** Age in human years, rounded to a whole number. */
  humanYears: number;
  stage: LifeStage;
  stageLabel: string;
  /** What this stage means in practice. */
  stageNote: string;
  /** Age as a share of the average lifespan for the size, 0-1. */
  lifeProgress: number;
}

const STAGE_NOTES: Record<LifeStage, string> = {
  puppy: 'Still growing. Vaccination schedule, socialisation window and rapid change month to month.',
  adolescent: 'Physically close to adult, mentally not. This is when training regressions and testing behaviour show up.',
  adult: 'Prime years. Steady weight, settled temperament, annual check-ups.',
  mature: 'Middle age. Worth watching weight, teeth and any stiffness after exercise.',
  senior: 'Senior. Twice-yearly check-ups are the usual advice, and changes in drinking, weight or sleep are worth reporting.',
};

const STAGE_LABELS: Record<LifeStage, string> = {
  puppy: 'Puppy',
  adolescent: 'Adolescent',
  adult: 'Adult',
  mature: 'Mature adult',
  senior: 'Senior',
};

/**
 * Life stage by dog years, shifted by size: a giant breed is senior years
 * before a small one, which is the whole point of doing this by size.
 */
function stageFor(dogYears: number, band: SizeBand): LifeStage {
  const matureStart = band.seniorFrom * 0.6;
  if (dogYears < 1) return 'puppy';
  if (dogYears < 2) return 'adolescent';
  if (dogYears < matureStart) return 'adult';
  if (dogYears < band.seniorFrom) return 'mature';
  return 'senior';
}

/**
 * Convert a dog's age to human years.
 *
 * @param dogYears age in years; fractions are fine (0.5 = six months)
 */
export function dogAgeToHuman(dogYears: number, size: SizeKey): AgeResult {
  const band = bandFor(size);
  const age = Math.max(0, dogYears);

  let human: number;
  if (age <= 1) {
    human = age * 15;
  } else if (age <= 2) {
    human = 15 + (age - 1) * 9;
  } else {
    human = 24 + (age - 2) * band.yearlyRate;
  }

  const stage = stageFor(age, band);

  return {
    humanYears: Math.round(human),
    stage,
    stageLabel: STAGE_LABELS[stage],
    stageNote: STAGE_NOTES[stage],
    lifeProgress: Math.min(1, age / band.averageLifespan),
  };
}

/** An average is not a limit, so past it this stops counting. */
export function progressText(dogYears: number, size: SizeKey): string {
  const share = dogYears / bandFor(size).averageLifespan;
  return share < 1
    ? `${Math.round(share * 100)}% of the average lifespan for this size. Many dogs live longer.`
    : 'Past the average lifespan for this size, as many dogs are.';
}

/**
 * The other way round: what dog age corresponds to a human age.
 * Used for the "you at their age" comparison on the page.
 */
export function humanAgeToDog(humanYears: number, size: SizeKey): number {
  const band = bandFor(size);
  if (humanYears <= 15) return Number((humanYears / 15).toFixed(1));
  if (humanYears <= 24) return Number((1 + (humanYears - 15) / 9).toFixed(1));
  return Number((2 + (humanYears - 24) / band.yearlyRate).toFixed(1));
}

/**
 * A year-by-year table for the page, so a reader can see the whole curve
 * rather than one number.
 */
export function ageTable(size: SizeKey, maxYears = 16): { dogYears: number; humanYears: number; stage: string }[] {
  const rows = [];
  for (let y = 1; y <= maxYears; y++) {
    const r = dogAgeToHuman(y, size);
    rows.push({ dogYears: y, humanYears: r.humanYears, stage: r.stageLabel });
  }
  return rows;
}
