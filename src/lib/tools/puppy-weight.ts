/**
 * Predicting a puppy's adult weight from what it weighs now.
 *
 * Puppies grow to a fairly predictable percentage of their adult weight by a
 * given age, and that percentage depends on how big they will end up. So the
 * method is to divide current weight by the fraction of adult weight typical at
 * that age for that size class.
 *
 * The curves come from the WALTHAM puppy growth charts, built from about 50,000
 * healthy dogs: Salt et al. 2017, "Growth standard charts for monitoring
 * bodyweight in dogs of different sizes", PLOS ONE 12(9): e0182064. Each is the
 * 50th centile, male and female averaged, as a fraction of its value where the
 * chart ends. Our size classes map to the charts by adult weight: toy is the
 * chart under 6.5 kg, small the average of 6.5-9 and 9-15 kg, medium the average
 * of 9-15 and 15-30 kg, large 30-40 kg and giant over 47.5 kg.
 *
 * The charts start at 12 weeks. The points at 6, 8 and 10 weeks continue each
 * curve back to zero as a power of age, matching its slope at 12 weeks. They
 * are an extrapolation, and estimates that use them are marked low confidence.
 *
 * Accuracy is limited and the page says so plainly. Mixed-breed puppies of
 * unknown parentage are the weakest case, growth is not perfectly smooth, and
 * an individual can land well outside the range. Treat the output as a bracket
 * for buying a crate and a harness, not a promise.
 */

export type GrowthClass = 'toy' | 'small' | 'medium' | 'large' | 'giant';

export interface GrowthClassDef {
  key: GrowthClass;
  label: string;
  /** Adult weight range in pounds this class describes. */
  adultRange: [number, number];
  description: string;
  /** Age in weeks at which growth is essentially finished. */
  matureWeeks: number;
  /** age in weeks -> fraction of adult weight typically reached */
  curve: [weeks: number, fraction: number][];
}

/**
 * Growth curves by size class. Larger dogs reach a smaller fraction of their
 * adult weight at any given age, because they keep growing for far longer.
 */
export const GROWTH_CLASSES: GrowthClassDef[] = [
  {
    key: 'toy',
    label: 'Toy',
    adultRange: [2, 12],
    description: 'Chihuahua, Pomeranian, Yorkshire Terrier',
    matureWeeks: 55,
    curve: [[6, 0.23], [8, 0.29], [10, 0.36], [12, 0.43], [14, 0.49], [16, 0.55], [20, 0.66], [24, 0.74], [30, 0.83], [36, 0.89], [44, 0.95], [52, 0.99], [55, 1]],
  },
  {
    key: 'small',
    label: 'Small',
    adultRange: [13, 25],
    description: 'Beagle, French Bulldog, Cavalier King Charles Spaniel',
    matureWeeks: 65,
    curve: [[6, 0.17], [8, 0.23], [10, 0.3], [12, 0.36], [14, 0.43], [16, 0.5], [20, 0.61], [24, 0.7], [30, 0.8], [36, 0.87], [44, 0.93], [52, 0.96], [65, 1]],
  },
  {
    key: 'medium',
    label: 'Medium',
    adultRange: [26, 55],
    description: 'Border Collie, Cocker Spaniel, Australian Shepherd',
    matureWeeks: 70,
    curve: [[6, 0.13], [8, 0.19], [10, 0.25], [12, 0.32], [14, 0.38], [16, 0.45], [20, 0.57], [24, 0.67], [30, 0.79], [36, 0.86], [44, 0.92], [52, 0.96], [62, 0.99], [70, 1]],
  },
  {
    key: 'large',
    label: 'Large',
    adultRange: [56, 100],
    description: 'Labrador Retriever, German Shepherd, Golden Retriever',
    matureWeeks: 75,
    curve: [[6, 0.1], [8, 0.16], [10, 0.22], [12, 0.29], [14, 0.36], [16, 0.43], [20, 0.56], [24, 0.67], [30, 0.8], [36, 0.88], [44, 0.94], [52, 0.97], [62, 0.99], [75, 1]],
  },
  {
    key: 'giant',
    label: 'Giant',
    adultRange: [101, 200],
    description: 'Great Dane, Mastiff, Saint Bernard, Newfoundland',
    matureWeeks: 80,
    curve: [[6, 0.1], [8, 0.15], [10, 0.21], [12, 0.27], [14, 0.33], [16, 0.39], [20, 0.5], [24, 0.61], [30, 0.74], [36, 0.83], [44, 0.91], [52, 0.95], [62, 0.98], [72, 0.99], [80, 1]],
  },
];

export function growthClass(key: GrowthClass): GrowthClassDef {
  return GROWTH_CLASSES.find((c) => c.key === key) ?? GROWTH_CLASSES[2];
}

/** Pick the class an expected adult weight falls into, including weights between two ranges. */
export function classForAdultWeight(lb: number): GrowthClassDef {
  return GROWTH_CLASSES.find((c) => lb < c.adultRange[1] + 1) ?? GROWTH_CLASSES[GROWTH_CLASSES.length - 1];
}

/** Linear interpolation along the growth curve. */
export function fractionAt(def: GrowthClassDef, weeks: number): number {
  const curve = def.curve;
  if (weeks <= curve[0][0]) return curve[0][1] * (weeks / curve[0][0]);
  if (weeks >= def.matureWeeks) return 1;

  for (let i = 0; i < curve.length - 1; i++) {
    const [w1, f1] = curve[i];
    const [w2, f2] = curve[i + 1];
    if (weeks >= w1 && weeks <= w2) {
      const t = (weeks - w1) / (w2 - w1);
      return f1 + (f2 - f1) * t;
    }
  }
  return 1;
}

export interface WeightPrediction {
  /** Best estimate of adult weight, pounds. */
  adultLb: number;
  /** Plausible range, pounds. */
  rangeLb: [number, number];
  /** Percentage of adult weight this puppy has already reached. */
  percentGrown: number;
  /** Weeks until growth is essentially finished. */
  weeksRemaining: number;
  /** How much confidence the age justifies. */
  confidence: 'low' | 'moderate' | 'good';
  confidenceNote: string;
  /** Projected weight at future ages, for the chart. */
  projection: { weeks: number; lb: number }[];
}

/**
 * @param currentLb what the puppy weighs today
 * @param ageWeeks how old it is, in weeks
 */
export function predictAdultWeight(currentLb: number, ageWeeks: number, cls: GrowthClass): WeightPrediction {
  const def = growthClass(cls);
  const weeks = Math.max(4, ageWeeks);
  const fraction = fractionAt(def, weeks);
  const adult = currentLb / fraction;

  // Very young puppies carry the most error: a small absolute difference is a
  // large proportional one when they are only a fifth of their adult size.
  const spread = weeks < 12 ? 0.25 : weeks < 20 ? 0.18 : weeks < 32 ? 0.12 : 0.08;
  const confidence = weeks < 12 ? 'low' : weeks < 24 ? 'moderate' : 'good';
  const confidenceNote =
    weeks < 12
      ? 'Under 12 weeks the estimate is rough — small differences now scale up a long way.'
      : weeks < 24
        ? 'A reasonable estimate. It will tighten up considerably by six months.'
        : 'Most of the growing is done, so this estimate is the reliable kind.';

  const projection = def.curve
    .filter(([w]) => w >= weeks)
    .map(([w]) => ({ weeks: w, lb: Math.round(adult * fractionAt(def, w) * 10) / 10 }));

  return {
    adultLb: Math.round(adult * 10) / 10,
    rangeLb: [Math.round(adult * (1 - spread)), Math.round(adult * (1 + spread))],
    percentGrown: Math.round(fraction * 100),
    weeksRemaining: Math.max(0, def.matureWeeks - weeks),
    confidence,
    confidenceNote,
    projection,
  };
}

/** Weeks from a human-friendly months value. */
export const monthsToWeeks = (months: number): number => Math.round(months * 4.345);

export interface GrowthRow {
  label: string;
  /** Percentage of adult weight reached. */
  percent: number;
  lb: string[];
  kg: string[];
}

const CHART_AGES: [weeks: number, label: string][] = [
  [8, '8 weeks'], [12, '12 weeks'], [16, '16 weeks'], [26, '6 months'], [39, '9 months'], [52, '1 year'],
];
const shortWeight = (n: number) => (n < 10 ? String(Math.round(n * 10) / 10) : String(Math.round(n)));

/**
 * Typical puppy weights for a breed, from its adult range and the same curves
 * the calculator uses. Null where one range covers several sizes of dog
 * (Poodle, American Eskimo Dog), because the rows would describe none of them.
 * A breed with only a limit or a single figure gets one number a row, and
 * `prefix` says how to read it.
 */
export function breedGrowthChart(minLb?: number | null, maxLb?: number | null) {
  if (!minLb && !maxLb) return null;
  if (minLb && maxLb && maxLb / minLb >= 3 && maxLb >= 15) return null;
  const adult = [...new Set([minLb, maxLb].filter((n): n is number => !!n))];
  const prefix = adult.length === 2 ? '' : minLb && maxLb ? 'about ' : maxLb ? 'up to ' : 'at least ';
  const cls = classForAdultWeight(adult.reduce((a, b) => a + b, 0) / adult.length);
  const row = (label: string, fraction: number): GrowthRow => {
    const lb = adult.map((n) => n * fraction);
    return {
      label,
      percent: Math.round(fraction * 100),
      lb: lb.map(shortWeight),
      kg: lb.map((n) => shortWeight(n / 2.20462)),
    };
  };
  const matureMonths = Math.round(cls.matureWeeks / 4.345);
  return {
    cls,
    prefix,
    matureMonths,
    rows: [...CHART_AGES.map(([weeks, label]) => row(label, fractionAt(cls, weeks))), row('Adult', 1)],
  };
}
