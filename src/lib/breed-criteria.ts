/**
 * The scores shown when breeds are compared, all out of 10 and all read the
 * same way: a longer bar means more of what the label says.
 *
 * Used by the article tables, the head-to-head panel and the picker on
 * /compare, so the three cannot disagree. Safe in browser code.
 */
type Traits = Partial<Record<string, number | null>> | null | undefined;

export interface Criterion {
  label: string;
  hint: string;
  /** "The Beagle ___" when it scores higher than one other breed. */
  more: string;
  /** "The Beagle ___" when it scores highest of three or four. */
  most: string;
  /** "The Beagle ___" when it scores lowest of three or four. */
  least: string;
  /** `size` is the breed's size, as the CMS value or its label. Only some scores need it. */
  value: (t: Traits, size?: string | null) => number | null;
}

const score = (key: string) => (t: Traits) => (typeof t?.[key] === 'number' ? (t[key] as number) : null);
const flipped = (key: string) => (t: Traits) => {
  const v = score(key)(t);
  return v == null ? null : 11 - v;
};

/**
 * What a dog's size does to its apartment score: how well that size fits, and the
 * most it can reach. However quiet it is, a big dog is never better than workable.
 * Checked against what the breed profiles say about apartments.
 */
const ROOM: Record<string, { fits: number; most: number }> = {
  small: { fits: 10, most: 10 },
  medium: { fits: 7, most: 10 },
  large: { fits: 4, most: 5 },
  giant: { fits: 1, most: 4 },
};

export const CRITERIA: Record<string, Criterion> = {
  lowShedding: { label: 'Low Shedding', hint: 'Higher means less loose hair', more: 'sheds less', most: 'sheds least', least: 'sheds most', value: flipped('sheddingLevel') },
  easyGrooming: { label: 'Easy Grooming', hint: 'Higher means less coat care', more: 'needs less grooming', most: 'needs the least grooming', least: 'needs the most grooming', value: flipped('groomingNeeds') },
  apartmentFriendly: {
    label: 'Apartment Friendly',
    hint: 'Smaller, calmer, quieter dogs score higher',
    more: 'suits an apartment better',
    most: 'suits an apartment best',
    least: 'suits an apartment least',
    value: (t, size) => {
      const parts = [score('adaptability')(t), flipped('barkingLevel')(t), flipped('energyLevel')(t)];
      const room = ROOM[(size ?? '').toLowerCase()];
      if (!room || parts.some((v) => v == null)) return null;
      const mean = (parts as number[]).reduce((a, b) => a + b, room.fits) / 4;
      return Math.min(Math.round(mean), room.most);
    },
  },
  childFriendly: { label: 'Child Friendly', hint: 'Patient and comfortable with children', more: 'scores higher with children', most: 'scores highest with children', least: 'scores lowest with children', value: score('childFriendly') },
  petFriendly: { label: 'Pet Friendly', hint: 'Lives easily with other dogs and pets', more: 'gets on better with other pets', most: 'gets on best with other pets', least: 'scores lowest with other pets', value: score('petFriendly') },
  trainability: { label: 'Trainability', hint: 'Learns readily and responds to training', more: 'is easier to train', most: 'is the easiest to train', least: 'is the hardest to train', value: score('trainability') },
  energyLevel: { label: 'Energy Level', hint: 'Higher means more daily exercise', more: 'needs more exercise', most: 'needs the most exercise', least: 'needs the least exercise', value: score('energyLevel') },
  watchdogAbility: { label: 'Watchdog Ability', hint: 'Quick to raise the alarm', more: 'is the better watchdog', most: 'is the best watchdog', least: 'is the least watchful', value: score('watchdogAbility') },
  barkingControl: { label: 'Barking Control', hint: 'Higher means less barking', more: 'barks less', most: 'barks least', least: 'barks most', value: flipped('barkingLevel') },
  adaptability: { label: 'Adaptability', hint: 'Copes with change in home and routine', more: 'copes better with change', most: 'copes best with change', least: 'copes least well with change', value: score('adaptability') },
  intelligence: { label: 'Intelligence', hint: 'Picks up new tasks quickly', more: 'picks things up faster', most: 'picks things up fastest', least: 'takes longest to pick things up', value: score('intelligence') },
  healthRobustness: { label: 'Health Robustness', hint: 'Higher means fewer serious inherited problems', more: 'has fewer inherited health problems', most: 'has the fewest inherited health problems', least: 'has the most inherited health problems', value: score('healthRobustness') },
};

export const DEFAULT_CRITERIA = ['childFriendly', 'petFriendly', 'trainability', 'energyLevel', 'lowShedding', 'easyGrooming', 'apartmentFriendly', 'watchdogAbility'];

/** Criteria an article asks for, without any this file does not know. */
export const knownCriteria = (keys: string[]): string[] => {
  const known = keys.filter((k) => k in CRITERIA);
  return known.length ? known : DEFAULT_CRITERIA;
};
