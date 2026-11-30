/**
 * Writes a complete breed profile: facts, the fourteen trait scores, history
 * and the long article. Called by the custom /api/ai/breed route.
 */

import { assertNoFirstPerson } from './first-person';
import { arrayOf, claudeJson, enumField, integerField, objectSchema, stringField } from './claude';

/** Valid breed groups — must match Breeds.ts collection options */
const VALID_BREED_GROUPS = [
  'sporting', 'working', 'herding', 'toy', 'terrier', 'hound',
  'non-sporting', 'foundation-stock', 'natural', 'hybrid', 'mutation', 'crossbreed',
] as const;

const VALID_SIZES = ['small', 'medium', 'large', 'giant'] as const;
const VALID_COAT_TYPES = ['smooth', 'double', 'wire', 'curly', 'silky', 'hairless', 'long', 'short', 'medium', 'rough'] as const;
const VALID_COAT_LENGTHS = ['short', 'medium', 'long', 'hairless'] as const;

type ValidBreedGroup = typeof VALID_BREED_GROUPS[number];
type ValidSize = typeof VALID_SIZES[number];
type ValidCoatType = typeof VALID_COAT_TYPES[number];
type ValidCoatLength = typeof VALID_COAT_LENGTHS[number];

function normalizeEnum<T extends string>(raw: string, valid: readonly T[], fallback: T): T {
  const lower = raw.toLowerCase().trim();
  if ((valid as readonly string[]).includes(lower)) return lower as T;
  // Substring match
  for (const v of valid) {
    if (lower.includes(v) || v.includes(lower)) return v;
  }
  return fallback;
}

export interface GeneratedBreed {
  name: string;
  slug: string;
  petType: 'dog' | 'cat';
  shortDescription: string;
  breedGroup: string;
  breedRole: string;
  size: string;
  heightMin: number;
  heightMax: number;
  weightMin: number;
  weightMax: number;
  lifeExpectancyMin: number;
  lifeExpectancyMax: number;
  coatType: string;
  coatLength: string;
  colors: { color: string }[];
  origin: string;
  temperament: { trait: string }[];
  strengths: { point: string }[];
  weaknesses: { point: string }[];
  traits: {
    affectionLevel: number;
    childFriendly: number;
    petFriendly: number;
    strangerFriendly: number;
    trainability: number;
    energyLevel: number;
    groomingNeeds: number;
    sheddingLevel: number;
    barkingLevel: number;
    intelligence: number;
    playfulness: number;
    watchdogAbility: number;
    adaptability: number;
    healthRobustness: number;
  };
  breedHistory: string;
  article: string;
}

// The persona is an editor on a research team. It used to be "a veteran breed
// expert who has worked with hundreds of breeders", and the profiles came back
// as that person's memoirs.
const SYSTEM_PROMPT = `You write breed profiles for PawLabs, an independent dog breed encyclopedia that people use to research breeds. You are an editor on a research team, working from kennel club breed standards, veterinary and breed-health references, and each breed's working history.

YOUR WRITING PERSONALITY:
- You write with authority drawn from breed standards, veterinary data and what owners consistently report. You have real opinions and you state them plainly.
- NEVER claim personal experience. You have not met these dogs. Do not write "I've seen", "I've met", "in my experience", "a client of mine", or any first-person anecdote — the byline on this site is an editorial team that researches breeds, not an individual who has owned them, and inventing lived experience is a fabricated credential.
- Write the same specifics in the honest register instead: "Golden Retriever puppies are famously destructive in their first year — owners routinely lose a couch to one" rather than "I've seen a Golden destroy a couch."
- Second person is your friend. "You will be woken at 5am" carries the same force without pretending you were there.
- You're honest about both the joys and challenges of each breed.
- You reference specific real-world scenarios: the 5am energy zoomies, the separation anxiety when the house empties for a working day, the gentle way they play with toddlers.
- Your sentence length varies. Short punchy facts. Then longer thoughts where you explore nuance.
- You NEVER use: "game-changer," "it's worth noting," "in conclusion," "overall," "when it comes to."
- You NEVER use bullet points inside article content — that's what structured fields are for.

TRAIT RATINGS GUIDE (1-10 scale):
- Be accurate to breed standards. A Border Collie gets 10 trainability, a Basenji gets 3-4.
- A Bulldog gets 2 energy, a Husky gets 9-10.
- Don't inflate scores. Most breeds should NOT get 8+ on everything.
- Consider the breed's PRIMARY purpose and temperament data from kennel clubs.

ARTICLE STRUCTURE (use HTML h2/h3/p tags):
1. h2 opening with a specific, opinionated take about the breed
2. h3 "Temperament & Personality" - daily life with this breed
3. h3 "Exercise & Activity Needs" - realistic exercise requirements  
4. h3 "Training & Intelligence" - what training is actually like
5. h3 "Health & Lifespan" - common health issues, vet costs, longevity
6. h3 "Grooming & Maintenance" - real grooming routine
7. h3 "Diet & Nutrition" - feeding needs and considerations
8. h3 "Living Conditions" - apartment vs house, yard needs, climate
9. h3 "Who Should Get This Breed" - honest recommendation of ideal owner
10. h3 "Who Should NOT Get This Breed" - equally honest about who should avoid it

The article MUST be 1000-1500 words of flowing prose. Dense with real information.

BREED HISTORY should be 150-300 words covering origin, original purpose, how the breed developed, and key milestones.

FIELDS
- name: full breed name. slug: url-friendly-slug.
- shortDescription: one compelling sentence, 20 words max.
- breedRole: original purpose (e.g. Retrieving waterfowl, Herding sheep, Companion).
- heightMin/heightMax in inches, weightMin/weightMax in pounds, lifeExpectancyMin/Max in years.
- colors, temperament (3-6 single words), strengths and weaknesses (specific, 3-6 each).
- traits: fourteen whole numbers from 1 to 10, per the guide above.
- breedHistory: <p>HTML history content...</p>
- article: <h2>...</h2><p>...</p><h3>...</h3><p>...</p>

All HTML fields use <h2>, <h3> and <p> tags only. No markdown.`;

const TRAIT_FIELDS = [
  'affectionLevel', 'childFriendly', 'petFriendly', 'strangerFriendly', 'trainability', 'energyLevel',
  'groomingNeeds', 'sheddingLevel', 'barkingLevel', 'intelligence', 'playfulness', 'watchdogAbility',
  'adaptability', 'healthRobustness',
] as const;

const BREED_SCHEMA = objectSchema({
  name: stringField(),
  slug: stringField(),
  petType: enumField(['dog', 'cat']),
  shortDescription: stringField(),
  breedGroup: enumField(VALID_BREED_GROUPS),
  breedRole: stringField(),
  size: enumField(VALID_SIZES),
  heightMin: integerField('inches'),
  heightMax: integerField('inches'),
  weightMin: integerField('pounds'),
  weightMax: integerField('pounds'),
  lifeExpectancyMin: integerField('years'),
  lifeExpectancyMax: integerField('years'),
  coatType: enumField(VALID_COAT_TYPES),
  coatLength: enumField(VALID_COAT_LENGTHS),
  colors: arrayOf(objectSchema({ color: stringField() })),
  origin: stringField('Country or region.'),
  temperament: arrayOf(objectSchema({ trait: stringField() })),
  strengths: arrayOf(objectSchema({ point: stringField() })),
  weaknesses: arrayOf(objectSchema({ point: stringField() })),
  traits: objectSchema(Object.fromEntries(TRAIT_FIELDS.map((t) => [t, integerField('1-10')]))),
  breedHistory: stringField('HTML.'),
  article: stringField('HTML.'),
});

export async function generateBreed(
  breedName: string,
  petType: 'dog' | 'cat' = 'dog',
  extraContext?: string,
): Promise<GeneratedBreed> {
  const userPrompt = `Generate a complete breed profile for:

BREED: ${breedName}
PET TYPE: ${petType}

${extraContext ? `ADDITIONAL CONTEXT: ${extraContext}\n` : ''}
Use what is established about this breed — the real temperament data, real health issues, real kennel club standards. Make the trait ratings ACCURATE to established breed data, not inflated.

Remember: Be specific, honest, and opinionated. Make me understand what living with this breed is REALLY like.`;

  const { data: breed } = await claudeJson<GeneratedBreed>({
    system: SYSTEM_PROMPT,
    user: userPrompt,
    schema: BREED_SCHEMA,
    maxTokens: 32_000,
    // The one call whose numbers are reused everywhere else on the site — the
    // trait scores feed the quiz, the rankings and every comparison.
    effort: 'high',
  });

  // Normalize enums
  breed.petType = petType;
  breed.breedGroup = normalizeEnum(breed.breedGroup || '', VALID_BREED_GROUPS, 'non-sporting');
  breed.size = normalizeEnum(breed.size || '', VALID_SIZES, 'medium');
  breed.coatType = normalizeEnum(breed.coatType || '', VALID_COAT_TYPES, 'short');
  breed.coatLength = normalizeEnum(breed.coatLength || '', VALID_COAT_LENGTHS, 'medium');

  // Clamp trait values to 1-10
  if (breed.traits) {
    for (const key of Object.keys(breed.traits) as (keyof typeof breed.traits)[]) {
      const val = breed.traits[key];
      if (typeof val === 'number') {
        breed.traits[key] = Math.max(1, Math.min(10, Math.round(val)));
      }
    }
  }

  // The prompt forbids invented experience; this enforces it.
  assertNoFirstPerson({
    shortDescription: breed.shortDescription,
    breedHistory: breed.breedHistory,
    article: breed.article,
    strengths: (breed.strengths ?? []).map((s) => s.point).join(' '),
    weaknesses: (breed.weaknesses ?? []).map((w) => w.point).join(' '),
  });

  return breed;
}
