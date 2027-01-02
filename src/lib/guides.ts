/**
 * The guides, in the order they are listed: seasonal ones first.
 *
 * One list feeds the /guides hub, the footer of every page, the homepage and
 * llms.txt. Before it existed each guide was linked only from wherever someone
 * remembered to link it; the Christmas guide had one inbound link two days
 * before Christmas. Add a guide here and it is linked everywhere. It also
 * needs a line in STATIC_ROUTES in scripts/compute-lastmod.ts.
 *
 * The field names match what ToolCard needs, so guides reuse its card.
 */
export interface Guide {
  slug: string;
  title: string;
  shortName: string;
  cardBlurb: string;
  /** Picture from public/art. */
  art: string;
  tint: string;
  accent: string;
}

export const GUIDES: Guide[] = [
  {
    slug: 'westminster-winners-by-breed',
    title: 'Which dog breeds win Westminster?',
    shortName: 'Westminster Winners',
    cardBlurb: "Every winning breed since 1907, and five of America's favourites that never have.",
    art: 'group-terrier',
    tint: '#f1dfc4',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'puppy-first-year-plan',
    title: "Your puppy's first year: a free plan to print",
    shortName: 'Puppy First-Year Plan',
    cardBlurb: 'Meals, vaccines, training and a weekly fridge chart, on six printable pages.',
    art: 'puppy',
    tint: '#CBE6EE',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'dog-breeds-that-look-alike',
    title: 'Dog breeds that look alike, and how to tell them apart',
    shortName: 'Lookalike Breeds',
    cardBlurb: 'Husky or Malamute? Pairs side by side, with the one thing to check for each.',
    art: 'group-hound',
    tint: '#f6e3b8',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'dog-breeds-a-to-z',
    title: 'Dog breeds by letter, from A to Z',
    shortName: 'Dog Breeds A to Z',
    cardBlurb: 'Every breed under its first letter, and what to say for Q, U, X and Z.',
    art: 'group-toy',
    tint: '#cdefe0',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'most-popular-dog-breeds-by-year',
    title: 'Most popular dog breeds in America, 1970 to 2025',
    shortName: 'Popular Breeds by Year',
    cardBlurb: 'The top ten for all 56 years, a one-minute video, and the No. 1 dog the year you were born.',
    art: 'group-non-sporting',
    tint: '#cfe4da',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'dogs-scared-of-thunder-by-breed',
    title: 'Which dog breeds are most afraid of thunder?',
    shortName: 'Thunder Fear by Breed',
    cardBlurb: '75 breeds ranked, what the storm studies found, and a free plan to print.',
    art: 'group-working',
    tint: '#d9d6ea',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'dogs-scared-of-fireworks-by-breed',
    title: 'Which dog breeds are most afraid of fireworks?',
    shortName: 'Firework Fear by Breed',
    cardBlurb: '75 breeds and varieties ranked, from a survey of 13,715 dogs.',
    art: 'group-terrier',
    tint: '#dde3ec',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'dogs-and-fireworks',
    title: 'Dogs and fireworks: what actually helps',
    shortName: 'Dogs and Fireworks',
    cardBlurb: 'What worked for 1,225 owners, what did not, and a free one-page plan to print.',
    art: 'group-hound',
    tint: '#f6e3b8',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'anxious-dog-breeds',
    title: 'Which dog breeds are most anxious?',
    shortName: 'Most Anxious Dog Breeds',
    cardBlurb: 'Breed by breed results from a study of 13,700 dogs.',
    art: 'group-herding',
    tint: '#dde8e0',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'hypoallergenic-dogs',
    title: 'Hypoallergenic dogs: what the label actually means',
    shortName: 'Hypoallergenic Dogs',
    cardBlurb: 'What researchers found when they measured the allergens.',
    art: 'group-non-sporting',
    tint: '#e6d8ef',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'zurich-and-new-york-dogs',
    title: 'Which dogs live in Zurich and New York?',
    shortName: 'Zurich and New York Dogs',
    cardBlurb: 'Breeds rising and fading, counted from both cities’ dog registers.',
    art: 'group-toy',
    tint: '#f3dfe3',
    accent: 'var(--color-brand-800)',
  },
  {
    slug: 'christmas-foods-for-dogs',
    title: 'What can dogs eat at Christmas?',
    shortName: 'Christmas Foods for Dogs',
    cardBlurb: 'What to keep off the plate, and what is fine to share.',
    art: 'christmas',
    tint: '#f8d8d0',
    accent: 'var(--color-brand-800)',
  },
];
