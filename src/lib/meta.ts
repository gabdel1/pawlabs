/**
 * Search-result copy: <title> and <meta name="description"> for breed profiles
 * and comparison articles.
 *
 * Why this exists: the old title pattern ("<Breed> — Breed Profile & Traits")
 * and the old description (the breed's one-line tagline) told a searcher
 * nothing they were scanning the result for. People typing a breed name want
 * temperament, size, lifespan, shedding, and whether it suits their household.
 * We already hold all of that as structured data, so the snippet is generated
 * from it rather than written by hand 201 times.
 *
 * Two hard constraints drive the odd-looking assembly below:
 *
 *   1. Titles must stay under 60 characters or Google truncates them, and breed
 *      names run from "Pug" (3) to "Nova Scotia Duck Tolling Retriever" (34).
 *   2. Descriptions must land in 140-160 characters for every breed, with the
 *      same name-length spread appearing *twice* in most phrasings.
 *
 * Neither can be met by one fixed template. Both functions therefore generate a
 * spread of candidate phrasings and pick the longest one that still fits, so a
 * short name gets the fullest version and a long name degrades gracefully
 * instead of being cut off mid-word by the search engine.
 */

import type { Breed, Comparison } from './payload';
import { formatRange } from './range';
import { BREED_GROUP_LABELS } from './traits';

/** Google truncates around 60; stay strictly under. */
const TITLE_MAX = 59;

/** Description window. Below 140 wastes space, above 160 gets cut. */
const DESC_MIN = 140;
const DESC_MAX = 160;

const BRAND = ' | PawLabs';

// ─── Titles ───────────────────────────────────────────────────────────

/**
 * Facet lists in descending order of usefulness. The first one that fits
 * within TITLE_MAX wins, so short names keep the full list.
 */
const TITLE_FACETS = [
  'Temperament, Size, Shedding & Care',
  'Temperament, Size & Shedding',
  'Temperament, Size & Care',
  'Temperament & Care',
  'Traits & Care',
];

/**
 * "Collie: Temperament, Size, Shedding & Care | PawLabs"
 *
 * Leads with the breed because that is the query, then the facets that match
 * what the searcher is actually after. The H1 stays the bare breed name — this
 * is the SERP headline, not the page headline.
 */
export function breedMetaTitle(breed: Breed): string {
  for (const facets of TITLE_FACETS) {
    const candidate = `${breed.name}: ${facets}${BRAND}`;
    if (candidate.length <= TITLE_MAX) return candidate;
  }
  // Nothing in the table fits. Only reachable if a breed name grows past ~34
  // characters, but a truncated title is worse than a plain one.
  return `${breed.name}${BRAND}`;
}

// ─── Trait rendering ──────────────────────────────────────────────────

/** Compact labels — the full TRAIT_LABELS strings are too long for a snippet. */
const TRAIT_SHORT: Record<string, string> = {
  affectionLevel: 'affection',
  childFriendly: 'kids',
  petFriendly: 'other pets',
  strangerFriendly: 'strangers',
  trainability: 'trainability',
  energyLevel: 'energy',
  groomingNeeds: 'grooming',
  sheddingLevel: 'shedding',
  barkingLevel: 'barking',
  intelligence: 'intelligence',
  playfulness: 'play',
  watchdogAbility: 'watchdog',
  adaptability: 'adaptability',
  healthRobustness: 'health',
};

/**
 * How much a trait pulls its weight in a search snippet. Shedding and
 * child-friendliness are what people actually type; playfulness is not. This
 * only breaks ties between equally distinctive scores — it never promotes an
 * average trait over a defining one.
 */
const TRAIT_PULL: Record<string, number> = {
  childFriendly: 1.6,
  sheddingLevel: 1.5,
  energyLevel: 1.35,
  trainability: 1.3,
  barkingLevel: 1.2,
  groomingNeeds: 1.2,
  petFriendly: 1.1,
  adaptability: 1.05,
  intelligence: 1.0,
  affectionLevel: 1.0,
  healthRobustness: 0.95,
  strangerFriendly: 0.9,
  watchdogAbility: 0.9,
  playfulness: 0.85,
};

/**
 * Traits where a bare number misleads. "shedding (9)" reads as a good score;
 * "shedding (heavy)" reads as what it is. Bands are [1-2, 3-4, 5-6, 7-8, 9-10].
 */
const QUALITATIVE: Record<string, [string, string, string, string, string]> = {
  sheddingLevel: ['minimal', 'light', 'moderate', 'high', 'heavy'],
  groomingNeeds: ['minimal', 'low', 'moderate', 'high', 'intensive'],
};

/**
 * "a Beagle" / "an Afghan Hound".
 *
 * A letter test rather than a phonetic one, which is correct for all 201 breeds
 * currently profiled — none begins with a "yoo" vowel ("a Eurasier") or a silent
 * consonant ("an Hungarian"). Those are the two cases to revisit if the list
 * ever grows one.
 */
function article(name: string): string {
  return /^[AEIOU]/i.test(name) ? 'an' : 'a';
}

function bandOf(score: number, bands: [string, string, string, string, string]): string {
  if (score <= 2) return bands[0];
  if (score <= 4) return bands[1];
  if (score <= 6) return bands[2];
  if (score <= 8) return bands[3];
  return bands[4];
}

interface ScoredTrait {
  key: string;
  value: number;
  rendered: string;
}

/** Scored traits, most defining first. Distance from mid-scale is what defines. */
function definingTraits(breed: Breed): ScoredTrait[] {
  const traits = breed.traits ?? {};
  return Object.entries(traits)
    .filter(([key, v]) => typeof v === 'number' && !Number.isNaN(v) && TRAIT_SHORT[key])
    .map(([key, v]) => {
      const value = Math.max(1, Math.min(10, Math.round(v as number)));
      const words = QUALITATIVE[key];
      return {
        key,
        value,
        rendered: `${TRAIT_SHORT[key]} (${words ? bandOf(value, words) : value})`,
        weight: Math.abs(value - 5.5) * (TRAIT_PULL[key] ?? 1),
      };
    })
    .sort((a, b) => b.weight - a.weight)
    .map(({ key, value, rendered }) => ({ key, value, rendered }));
}

/** Count of scored traits, so "and N more" is never a lie. */
function scoredTraitCount(breed: Breed): number {
  const traits = breed.traits ?? {};
  return Object.entries(traits).filter(
    ([key, v]) => typeof v === 'number' && !Number.isNaN(v) && TRAIT_SHORT[key],
  ).length;
}

// ─── Breed descriptions ───────────────────────────────────────────────

interface Candidate {
  text: string;
  /** Lower is better. Ranks phrasings we would rather ship, before length. */
  rank: number;
}

/**
 * Pick the best candidate that lands inside the description window.
 *
 * Rank beats length. Sorting purely by length looks sensible and is wrong: the
 * phrasings that name the breed a second time ("Is a Collie right for your
 * home?") are longer than the impersonal ones, so on a long breed name they
 * overflow and the generic fallback wins every time. Repeating the breed name
 * is worth more than the handful of characters, so it is ranked ahead and only
 * the tie is broken by length.
 */
function pickBest(candidates: Candidate[]): string {
  const byPreference = (a: Candidate, b: Candidate) =>
    a.rank - b.rank || b.text.length - a.text.length;

  const inRange = candidates
    .filter((c) => c.text.length >= DESC_MIN && c.text.length <= DESC_MAX)
    .sort(byPreference);
  if (inRange.length) return inRange[0].text;

  // Nothing landed in the window. Prefer the longest that is still not
  // truncated over a short one that wastes the slot.
  const under = candidates.filter((c) => c.text.length <= DESC_MAX).sort(byPreference);
  if (under.length) return under[0].text;

  return candidates.reduce((best, c) => (c.text.length < best.text.length ? c : best)).text;
}

/**
 * "Collie temperament, herding group, 50-75 lb, 12-14 yr lifespan. Scored 1-10
 *  on trainability (9), shedding (heavy), kids (8) and 11 more traits. Is a
 *  Collie right for your home?"
 *
 * Facts first because that is what gets scanned, the defining trait scores
 * second, and a question last that mirrors the one the searcher is really
 * asking. No adjectives — every number here is on the page.
 */
export function breedMetaDescription(breed: Breed): string {
  const name = breed.name;
  const traits = definingTraits(breed);
  const total = scoredTraitCount(breed);

  const group = breed.breedGroup
    ? (BREED_GROUP_LABELS[breed.breedGroup] ?? breed.breedGroup).toLowerCase()
    : null;

  const weight =
    formatRange(breed.weightMin, breed.weightMax, ' lb', '-');
  const life = formatRange(breed.lifeExpectancyMin, breed.lifeExpectancyMax, ' yr', '-');

  // Openers, longest first.
  const openers = [`${name} temperament, `, `${name}: `];

  // Fact clauses, longest first. Group is dropped before the hard numbers are.
  const factSets: string[] = [];
  for (const withGroup of group ? [true, false] : [false]) {
    for (const longLife of [true, false]) {
      const parts = [
        withGroup && group ? `${group} group` : null,
        weight,
        life ? (longLife ? `${life} lifespan` : life) : null,
      ].filter(Boolean);
      if (parts.length) factSets.push(`${parts.join(', ')}. `);
    }
  }
  if (!factSets.length) factSets.push('');

  // Trait clauses, longest first.
  const traitSets: string[] = [];
  for (const k of [3, 2]) {
    const picked = traits.slice(0, k);
    if (picked.length < k) continue;
    const rest = total - picked.length;
    const list = picked.map((t) => t.rendered).join(', ');
    traitSets.push(`Scored 1-10 on ${list}${rest > 0 ? ` and ${rest} more traits` : ''}. `);
    traitSets.push(`Rated on ${list}${rest > 0 ? ` and ${rest} more` : ''}. `);
  }
  if (!traitSets.length) traitSets.push('');

  // Closers, longest first. The long-name cases need the impersonal ones.
  const an = article(name);
  const closers: Candidate[] = [
    { text: `Is ${an} ${name} right for your home?`, rank: 0 },
    { text: `Is ${an} ${name} the right fit for your household?`, rank: 0 },
    { text: `Is the ${name} right for you?`, rank: 1 },
    { text: `Is this breed right for your home?`, rank: 2 },
    { text: `Is this the right breed for you?`, rank: 2 },
  ];

  const candidates: Candidate[] = [];
  for (const o of openers) {
    for (const f of factSets) {
      for (const t of traitSets) {
        for (const c of closers) {
          candidates.push({ text: `${o}${f}${t}${c.text}`, rank: c.rank });
        }
      }
    }
  }

  return pickBest(candidates);
}

// ─── Comparison descriptions ──────────────────────────────────────────

/** Trait keys as they appear in comparisonCriteria, mapped to snippet words. */
const CRITERION_SHORT: Record<string, string> = {
  lowShedding: 'shedding',
  easyGrooming: 'grooming',
  apartmentFriendly: 'apartment life',
  watchdogAbility: 'watchdog instinct',
  energyLevel: 'energy',
  trainability: 'trainability',
  childFriendly: 'kids',
  petFriendly: 'other pets',
  barkingControl: 'barking',
  adaptability: 'adaptability',
  intelligence: 'intelligence',
  healthRobustness: 'health',
  affectionLevel: 'affection',
  strangerFriendly: 'strangers',
  sheddingLevel: 'shedding',
  groomingNeeds: 'grooming',
  playfulness: 'play drive',
};

/**
 * Traits that actually separate the breeds being compared, widest spread first.
 *
 * A comparison's stored criteria are the same five on nearly every article, so
 * they describe the template rather than the matchup. The spread across the
 * real trait scores is what decides which breed someone should pick.
 */
function decidingTraits(breeds: Breed[]): string[] {
  if (breeds.length < 2) return [];
  const spreads: { key: string; spread: number }[] = [];

  for (const key of Object.keys(TRAIT_SHORT)) {
    const values = breeds
      .map((b) => (b.traits as Record<string, number> | undefined)?.[key])
      .filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
    if (values.length < 2) continue;
    const spread = Math.max(...values) - Math.min(...values);
    if (spread > 0) {
      spreads.push({ key, spread: spread * (TRAIT_PULL[key] ?? 1) });
    }
  }

  return spreads
    .sort((a, b) => b.spread - a.spread)
    .map((s) => TRAIT_SHORT[s.key])
    .slice(0, 4);
}

/** "A, B and C" / "A and B" — Oxford-comma-free, as the rest of the site reads. */
function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/**
 * Roundup articles number their per-breed sections ("1. Golden Retriever"), and
 * that ranking — not the stored relation order, which is alphabetical — is what
 * a reader wants named in the snippet.
 *
 * Reads the article body; never modifies it.
 */
export function rankedBreedNames(comparison: Comparison, breeds: Breed[]): string[] {
  const html = comparison.content ?? '';
  const ranked: { position: number; name: string }[] = [];

  for (const match of html.matchAll(/<h3[^>]*>\s*(\d+)\s*[.)]\s*([^<]+?)\s*<\/h3>/gi)) {
    const position = Number(match[1]);
    const heading = match[2].trim();
    // Only trust a heading that names a breed the article is actually about.
    const breed = breeds.find((b) => b.name.toLowerCase() === heading.toLowerCase());
    if (breed && !ranked.some((r) => r.name === breed.name)) {
      ranked.push({ position, name: breed.name });
    }
  }

  ranked.sort((a, b) => a.position - b.position);
  return ranked.map((r) => r.name);
}

/**
 * Names the breeds and the traits that decide between them, rather than the
 * stored summary — which on most articles is a near-identical abstract.
 *
 * Titles stay as the article H1, so this is the only half that changes.
 */
export function comparisonMetaDescription(comparison: Comparison, breeds: Breed[]): string {
  const ranked = rankedBreedNames(comparison, breeds);
  const order = ranked.length ? ranked : breeds.map((b) => b.name);
  const traits = decidingTraits(breeds);
  const isRoundup = ranked.length >= 4 || breeds.length >= 4;

  const candidates: Candidate[] = [];

  // How many breeds to name, longest first. A head-to-head names both; a
  // roundup names the top few and says how many others there are.
  const nameCounts = isRoundup ? [3, 2] : [breeds.length];

  for (const count of nameCounts) {
    const named = order.slice(0, count);
    if (!named.length) continue;
    const rest = order.length - named.length;

    // "A, B, C and 5 more" — comma-joined, because the trailing "and N more"
    // is already supplying the conjunction. joinNames would produce a second
    // one ("A, B and C and 5 more").
    const subjects = isRoundup
      ? [
          `${named.join(', ')} and ${rest} more, ranked. `,
          `${named.join(', ')} and ${rest} more. `,
        ]
      : [`${joinNames(named)} compared. `, `${joinNames(named)}. `];

    for (const traitCount of [4, 3, 2]) {
      const picked = traits.slice(0, traitCount);
      if (picked.length < Math.min(traitCount, traits.length)) continue;
      if (!picked.length) continue;

      const traitClauses = [
        `Where they differ most: ${joinNames(picked)}. `,
        `They split on ${joinNames(picked)}. `,
      ];

      const closers = [
        'Side-by-side trait scores and an honest verdict.',
        'Side-by-side trait scores, with the verdict.',
        'Trait scores side by side, plus the verdict.',
        'With side-by-side trait scores.',
        'Trait scores compared.',
      ];

      for (const s of subjects) {
        for (const t of traitClauses) {
          for (const c of closers) candidates.push({ text: `${s}${t}${c}`, rank: 0 });
        }
      }
    }
  }

  if (!candidates.length) {
    return (comparison.summary ?? `Comparing ${joinNames(breeds.map((b) => b.name))}.`).slice(0, DESC_MAX);
  }

  return pickBest(candidates);
}

// ─── Per-article overrides ────────────────────────────────────────────

/**
 * Hand-written SERP copy for articles worth tuning individually.
 *
 * Only the <title> and the description are overridden — the H1 keeps the
 * article's own title, and the body is untouched. Every description restates
 * what the article itself says, nothing more; the pair entries were added
 * 2026-12-16 for searches that showed impressions near page one but no clicks. That separation is the whole
 * point: a headline that reads well on the page ("Best Dog Breeds for Families
 * with Toddlers") and one that earns a click in a result list ("… (6 Ranked)")
 * are not always the same string.
 */
const COMPARISON_SEO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  // Rankings (2026-12-23): the generated line named breeds and traits but never
  // said what the page answers. Each of these restates the page's own text.
  'best-dogs-for-hot-climates': {
    title: "Best Dogs for Hot Climates: 7 Breeds Ranked | PawLabs",
    description:
      "The AKC's hot-weather breeds, checked against UK vet records on 905,543 dogs. Seven that suit the heat, nine at higher risk of heatstroke, and how to cool one.",
  },
  'best-dogs-for-people-who-travel': {
    title: "Best Dogs for Travel: 6 Small Breeds Ranked | PawLabs",
    description:
      "The Norfolk Terrier, Maltese and Toy Fox Terrier lead six small dogs for frequent travelers. Plus airline cabin rules, car sickness and border paperwork.",
  },
  'best-dog-breeds-for-homes-with-other-pets': {
    title: 'Dogs Good With Cats and Other Dogs: 8 Breeds | PawLabs',
    description:
      "The Cavalier, Golden Retriever and Coton de Tulear lead eight breeds that suit homes with cats and other dogs. See which to avoid and how to introduce them.",
  },
  'best-dogs-active-families-older-kids': {
    title: 'Best Dogs for Active Families: 8 Breeds Ranked | PawLabs',
    description:
      "The Vizsla, German Shorthaired Pointer and six more breeds for active families with older kids, checked against AKC lists, club advice and research on teens.",
  },
  'best-dogs-apartment-living-no-yard': {
    title: "Best Dogs for Apartments With No Yard: 8 Ranked | PawLabs",
    description:
      "Eight dog breeds that can live in a flat with no garden, led by the Coton de Tulear and Lhasa Apso, with research on barking, stairs and time spent alone.",
  },
  'best-dogs-for-agility-obedience-scent-work': {
    title: "Best Dogs for Agility, Obedience & Scent Work | PawLabs",
    description:
      "The Border Collie, Golden Retriever and Sheltie lead on 2025 AKC titles. See eight breeds ranked for dog sports, with injury research and starting ages.",
  },
  'best-dogs-for-cold-climates': {
    title: "Best Dogs for Cold Climates: 8 Ranked | PawLabs",
    description:
      "The Siberian Husky leads eight breeds ranked for cold winters. See what research says about coat and size, which breeds overheat, and how long is safe outside.",
  },
  'best-dogs-for-first-time-owners': {
    title: "Best Dogs for First-Time Owners: 8 Breeds | PawLabs",
    description:
      "The Golden Retriever, Poodle and Labrador lead eight breeds the AKC recommends for a first dog. See the daily work, the cautions and which breeds to avoid.",
  },
  'best-dogs-for-full-time-workers': {
    title: 'Best Dogs for Full-Time Workers: 6 Breeds | PawLabs',
    description:
      "No dog should be left all day, but some cope better than others. Six breeds for full-time workers, led by the Lhasa Apso, and the breeds that need company.",
  },
  'best-dogs-for-home-security': {
    title: "Best Dogs for Home Security: 7 Ranked | PawLabs",
    description:
      "The Doberman and Standard Schnauzer lead seven watchdogs ranked on breed sources and research. See what burglars say about dogs, and the legal limits.",
  },
  'best-dogs-for-households-with-teenagers': {
    title: "Best Dogs for Teenagers: 7 Breeds Ranked | PawLabs",
    description:
      "The Labrador, Golden Retriever and Keeshond lead seven breeds for teenagers. See how many teens really walk the dog, and the catch with each breed.",
  },
  'best-dogs-for-low-grooming': {
    title: "Best Low-Grooming Dogs: 8 Breeds Ranked | PawLabs",
    description:
      "Eight dog breeds that need about one brush a week, ranked on AKC and Kennel Club advice. See why short-coated dogs often need more nail and dental care.",
  },
  'best-dogs-for-nervous-anxious-owners': {
    title: "Best Dogs for Nervous or Anxious Owners | PawLabs",
    description:
      "Six steady dog breeds for nervous owners, ranked on behaviour studies and expert lists, with honest cautions on health, exercise and time left alone.",
  },
  'best-dogs-for-older-owners-low-energy': {
    title: 'Best Dogs for Seniors: 6 Small Breeds Ranked | PawLabs',
    description:
      "The AKC names 12 breeds for older owners. Six small, easy dogs ranked against health records and research on falls, led by the Coton de Tulear and Cavalier.",
  },
  'best-dogs-for-runners-and-hikers': {
    description:
      "Eight breeds whose kennel or breed clubs name running, hiking or endurance, from the Entlebucher to the Dalmatian, with cautions on young joints and recall.",
  },
  'best-dogs-for-rural-properties': {
    title: "Best Dogs for Rural Properties: 8 Ranked | PawLabs",
    description:
      "The Border Collie and Australian Cattle Dog lead for stock work, and the Swedish Vallhund for smallholdings. See eight breeds, livestock law and tick risks.",
  },
  'best-dogs-for-therapy-assistance-work': {
    title: 'Best Therapy and Service Dogs: 8 Breeds | PawLabs',
    description:
      "Labradors, Golden Retrievers and Poodles lead eight breeds for therapy and service work, based on studies of working dogs. See which job each breed suits.",
  },
  'best-dogs-small-houses-terraces': {
    title: "Best Dogs for Small Houses and Gardens: 8 Ranked | PawLabs",
    description:
      "Which dogs suit a terrace with a small garden? Eight breeds from Kennel Club listings for 181 breeds, led by the Whippet, and what research says on gardens.",
  },
  'best-hound-breeds-for-family-life': {
    title: "Best Hounds for Families: 8 Breeds Ranked | PawLabs",
    description:
      "The Beagle and Whippet lead eight hounds ranked for families. See which are quiet, which will bay at the neighbours, and the fence and lead each one needs.",
  },
  'best-low-energy-dogs-sofa-companions': {
    title: 'Best Low-Energy Dogs: 8 Calm Breeds Ranked | PawLabs',
    description:
      "Only two AKC breeds score as low as 2 out of 5 for energy. Eight calm dogs that need an hour a day or less, from the Cavalier to the Saint Bernard, ranked.",
  },
  'best-non-sporting-breeds-family-life': {
    title: "Best Non-Sporting Dogs for Families: 8 | PawLabs",
    description:
      "The Keeshond leads eight Non-Sporting breeds ranked for families. See what research says about smaller Poodles, and which breeds bark or need daily brushing.",
  },
  'best-toy-dogs-cold-climates': {
    title: 'Best Toy Dogs for Cold Winters: 5 Ranked | PawLabs',
    description:
      "Which toy dogs cope with a cold winter? Five ranked, led by the Coton de Tulear and Papillon, the breeds that feel the cold most, and how cold is too cold.",
  },
  'dogs-lowest-chronic-health-risks': {
    title: "Healthiest Dog Breeds: 8 Ranked on Data | PawLabs",
    description:
      "The Lancashire Heeler and Jack Russell lead eight breeds ranked on lifespan, vet care and owner reports. See the known health risks of each before you buy.",
  },
  'easiest-small-dogs-to-train-for-beginners': {
    title: "Easiest Small Dogs to Train: 8 Breeds | PawLabs",
    description:
      "The Cavalier leads eight small breeds that beginners can train. See what research says about housetraining, and which clever breeds to choose with care.",
  },
  'herding-breeds-ranked-for-family-life': {
    title: "Best Herding Dogs for Families: 8 Ranked | PawLabs",
    description:
      "The Icelandic Sheepdog leads eight herding breeds for families. See why research moved the Collie down, and which breeds nip, bark or need experienced owners.",
  },
  'lowest-shedding-dogs-for-allergy-sufferers': {
    title: "Low-Shedding Dogs for Allergies: 8 Ranked | PawLabs",
    description:
      "Xolo, Poodle and Bichon lead eight low-shedding breeds. See why no dog breed is proven to be allergy-safe, and what to check before you bring one home.",
  },
  'quietest-dog-breeds-thin-walls-night-shifts': {
    title: "Quietest Dogs for Thin Walls and Night Shifts | PawLabs",
    description:
      "The Whippet leads eight breeds that seldom bark. See what surveys say about night barking, why the Basenji is not silent, and how to manage night shifts.",
  },
  'sporting-breeds-ranked-family-life': {
    title: "Best Sporting Dogs for Families: 8 Ranked | PawLabs",
    description:
      "Golden or Labrador first? Eight sporting breeds ranked for families, with what behaviour research found and the exercise, grooming and health demands of each.",
  },
  'terrier-breeds-ranked-for-family-life': {
    title: "Best Terriers for Families: 8 Breeds Ranked | PawLabs",
    description:
      "The Border Terrier leads eight terriers ranked for families. See what research says about Staffords and Miniature Schnauzers, and which dig, bark or chase.",
  },
  'toy-breeds-ranked-family-life': {
    title: "Best Toy Dogs for Families: 7 Breeds Ranked | PawLabs",
    description:
      "The Cavalier and Havanese lead seven toy breeds ranked for families. See how easily tiny dogs get hurt, and what research found about small dogs and aggression.",
  },
  'working-group-breeds-family-life-ranking': {
    title: "Best Working Dogs for Families: 8 Ranked | PawLabs",
    description:
      "The Standard Schnauzer and Newfoundland lead eight Working breeds for families. See the drool, size and lifespan trade-offs, and which guardians to avoid.",
  },
  'best-dog-breeds-for-families-with-toddlers': {
    title: "Best Dogs for Families With Toddlers: 7 | PawLabs",
    description:
      "The Keeshond and Golden Retriever lead seven breeds for homes with toddlers. See which popular breeds come with a warning, and the safety rules to follow.",
  },
  'cavalier-king-charles-spaniel-vs-english-toy-spaniel-comparison': {
    title: "English Toy Spaniel vs Cavalier King Charles | PawLabs",
    description:
      "Known in Britain as the King Charles Spaniel, the English Toy is smaller, quieter and short-nosed; the Cavalier is larger and more outgoing. Health compared.",
  },
  'american-water-spaniel-vs-boykin-spaniel-comparison': {
    title: "Boykin vs American Water Spaniel: Differences | PawLabs",
    description:
      "The Boykin is the more sociable family dog; the American Water Spaniel is easier to train and sheds less. Two brown, webbed-footed gundogs compared.",
  },
  'german-shorthaired-pointer-vs-german-wirehaired-pointer-comparison': {
    title: "German Shorthaired vs Wirehaired Pointer | PawLabs",
    description:
      "Same German gundog roots, different coats and manners: the Shorthair sheds more and is friendlier, the Wirehair sheds lightly and can be aloof with strangers.",
  },
  'irish-wolfhound-vs-scottish-deerhound-comparison': {
    title: "Irish Wolfhound vs Scottish Deerhound | PawLabs",
    description:
      "The Wolfhound is much heavier and content with long walks; the Deerhound is lighter and needs to run freely every day. Size, health and lifespan compared.",
  },
  'beagle-vs-dachshund-comparison': {
    title: "Beagle vs Dachshund: Size, Temperament & Care | PawLabs",
    description:
      "The Beagle is better with young children and other dogs but needs an hour of exercise a day on a lead; the Dachshund needs less exercise but care for its back.",
  },
  'cairn-terrier-vs-yorkshire-terrier-comparison': {
    title: "Cairn Terrier vs Yorkie: Size, Coat & Temperament | PawLabs",
    description:
      "The Yorkie is a much smaller toy dog with a silky coat that needs daily brushing; the Cairn is a sturdier terrier brushed weekly. Both are vocal and long-lived.",
  },
  'golden-retriever-vs-labrador-comparison': {
    title: "Golden Retriever vs Labrador: Key Differences | PawLabs",
    description:
      "Equally good family dogs on AKC ratings. The Lab has more energy and barks more; cancer is the Golden's biggest health concern, joints and weight the Lab's.",
  },
  'kerry-blue-terrier-vs-airedale-terrier-comparison': {
    title: "Kerry Blue Terrier vs Airedale: Differences | PawLabs",
    description:
      "The Kerry Blue is smaller, does not shed and is rated better with young children; the Airedale, the largest terrier, gets on better with other dogs.",
  },
  'cardigan-welsh-corgi-vs-pembroke-welsh-corgi': {
    title: 'Cardigan vs Pembroke Welsh Corgi: Differences | PawLabs',
    description:
      'A Cardigan has a long, brushy tail; the AKC standard asks for a docked Pembroke tail. ' +
      'See how the two corgis differ in size, colour, shedding, barking and health.',
  },
};

/**
 * Hand-written SERP copy for breeds that earn impressions but no clicks.
 *
 * The generated title and description are built for coverage: they fit a
 * pattern across 201 pages and lead with numbers. That works for discovery and
 * badly for persuasion — these six pages were being shown and ignored. The
 * rewrites lead with what the searcher is deciding, not with what we measured.
 *
 * Everything else keeps the generated version.
 */
const BREED_SEO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  rottweiler: {
    title: 'Rottweiler: Temperament, Training & Family Fit | PawLabs',
    description:
      'What a Rottweiler is really like at home: confident, watchful, a lot of dog. Trainability, shedding and child-friendliness scored, and who should skip one.',
  },
  'jack-russell-terrier': {
    title: 'Jack Russell Terrier: Energy, Barking & Care | PawLabs',
    description:
      'Jack Russells need far more exercise than most owners expect. Energy, barking and trainability scored 1-10, and an honest read on the homes they suit.',
  },
  'german-shorthaired-pointer': {
    title: 'German Shorthaired Pointer: Exercise & Care | PawLabs',
    description:
      'The Kennel Club suggests more than two hours of exercise a day for a GSP. Exercise, shedding and trainability scored, plus the homes this gundog suits.',
  },
  'belgian-sheepdog': {
    title: 'Belgian Sheepdog: Temperament, Energy & Care | PawLabs',
    description:
      'The Belgian Sheepdog is a working herder first. Energy, trainability and grooming scored 1-10, plus a straight answer on who should not take one on.',
  },
};

/** Title for a breed page, hand-written where one has been supplied. */
export function breedTitle(breed: Breed): string {
  return BREED_SEO_OVERRIDES[breed.slug]?.title ?? breedMetaTitle(breed);
}

/** Description for a breed page, hand-written where one has been supplied. */
export function breedDescription(breed: Breed): string {
  return BREED_SEO_OVERRIDES[breed.slug]?.description ?? breedMetaDescription(breed);
}

/** The <title> for a comparison. Falls back to the article H1 plus the brand. */
export function comparisonMetaTitle(comparison: Comparison): string {
  return COMPARISON_SEO_OVERRIDES[comparison.slug]?.title ?? `${comparison.title}${BRAND}`;
}

/** The description for a comparison, hand-written where one has been supplied. */
export function comparisonDescription(comparison: Comparison, breeds: Breed[]): string {
  return (
    COMPARISON_SEO_OVERRIDES[comparison.slug]?.description ??
    comparisonMetaDescription(comparison, breeds)
  );
}

// ─── Internal linking ─────────────────────────────────────────────────

/** Roundups about living with children, most specific topic first. */
const FAMILY_TOPIC_RANK: { pattern: RegExp; specificity: number }[] = [
  { pattern: /\btoddler/i, specificity: 3 },
  { pattern: /\b(child|children|kid|kids)\b/i, specificity: 2 },
  { pattern: /\bfamil/i, specificity: 1 },
];

export interface FamilyRoundupLink {
  slug: string;
  title: string;
  /** 1-based rank within the article, when it is a ranked roundup. */
  position: number | null;
  total: number;
}

/**
 * The best "good with children" roundup to link a breed profile to.
 *
 * Chosen by how specifically the article is about children — an article about
 * toddlers beats a general family-life ranking — then by how well the breed
 * places in it. Returns null when the breed appears in no such article, which
 * is the common case and must not produce a link.
 */
export function familyRoundupFor(
  breed: Breed,
  featuredIn: Comparison[],
): FamilyRoundupLink | null {
  const candidates = featuredIn
    .map((comparison) => {
      const topic = FAMILY_TOPIC_RANK.find((t) => t.pattern.test(comparison.title));
      if (!topic) return null;

      const linked = (comparison.breeds || []).filter((b) => typeof b !== 'string') as Breed[];
      const ranked = rankedBreedNames(comparison, linked);
      const index = ranked.indexOf(breed.name);

      return {
        slug: comparison.slug,
        title: comparison.title,
        position: index >= 0 ? index + 1 : null,
        total: ranked.length || linked.length,
        specificity: topic.specificity,
      };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);

  if (!candidates.length) return null;

  candidates.sort(
    (a, b) =>
      b.specificity - a.specificity ||
      (a.position ?? 99) - (b.position ?? 99) ||
      a.slug.localeCompare(b.slug),
  );

  const { slug, title, position, total } = candidates[0];
  return { slug, title, position, total };
}
