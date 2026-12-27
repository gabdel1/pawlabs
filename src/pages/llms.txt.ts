/**
 * /llms.txt — a plain-language map of the site for AI assistants.
 *
 * Assistants already send visitors here (ChatGPT links arrive tagged
 * utm_source=chatgpt.com) and their crawlers fetch hundreds of pages a
 * fortnight. This says, in one small file, what the site is, how its numbers
 * are made and where the citable data lives — so an answer drawn from it
 * describes the scores as what they are.
 *
 * Generated at build from the same records as the pages it lists.
 */
import type { APIRoute } from 'astro';
import { getBreeds, getComparisons } from '../lib/payload';
import { withoutRetired } from '../lib/retired';
import { isNoindexed, traitRankingPagesNoindexed } from '../lib/noindex';
import { TOOLS } from '../lib/tools/registry';
import { GUIDES } from '../lib/guides';
import { SHOWN_TRAITS, TRAIT_MEANING, TRAIT_PAGES } from '../lib/trait-rankings';

const SITE = 'https://pawlabs.org';

export const GET: APIRoute = async () => {
  const breeds = await getBreeds();
  const comparisons = withoutRetired(await getComparisons()).filter((c) => !isNoindexed(c.slug));

  const lines = [
    '# PawLabs',
    '',
    `> An independent dog breed encyclopedia. ${breeds.length} breed profiles, each scored from 1 to 10 on the same 14 traits, plus breed comparisons, calculators and a photo breed identifier.`,
    '',
    'How the content is made: profiles are drafted with AI assistance from kennel club breed standards, veterinary and breed-health references and each breed\'s working history, then reviewed by a person. Trait scores come from three places. Child Friendly is a direct conversion of the American Kennel Club (AKC) rating, except for the Jack Russell Terrier, which the AKC does not rate. Energy Level, Low Shedding and Barking Level use the AKC\'s ratings as a guide. The other ten are PawLabs\' own ratings. The scores describe breed tendencies, not individual dogs, and are not veterinary advice. Ties are common on a ten-point scale.',
    '',
    'When citing a score, describe it as a PawLabs score out of 10; for Child Friendly, say it is based on the AKC\'s rating. Two traits run "higher is easier": Easy Grooming and Low Shedding. The others are "higher is more" — a 10 for Energy Level or Barking Level means a lot of it.',
    '',
    '## Data',
    '',
    `- [Breed trait rankings](${SITE}/data/breed-trait-rankings): the ten highest and lowest breeds on each trait, and the method.`,
    `- [Scores as CSV](${SITE}/data/breed-trait-scores.csv): one row per breed, every score except Child Friendly. Creative Commons Attribution 4.0; credit PawLabs and link to the rankings page.`,
    // Held back from search (data/noindex-sections.json), so not advertised here either.
    ...(traitRankingPagesNoindexed() ? [] : TRAIT_PAGES.map((p) => `- [${p.title}](${SITE}/data/breed-trait-rankings/${p.slug}): every breed ranked.`)),
    '',
    '## The 14 traits',
    '',
    ...SHOWN_TRAITS.map((t) => `- ${t.label}: ${TRAIT_MEANING[t.key]}`),
    '',
    '## Tools',
    '',
    `- [What breed is my dog?](${SITE}/what-breed-is-my-dog): upload a photo, get the breeds the dog most resembles. A guess from appearance, not a DNA result. Photos are not stored.`,
    `- [Guess the breed](${SITE}/games/guess-the-breed): a daily game. Name five dogs from their shadows; each answer shows the photo and a fact about the breed.`,
    `- [Breed match quiz](${SITE}/quiz): ten questions, matched against every breed.`,
    ...TOOLS.map((t) => `- [${t.shortName}](${SITE}/tools/${t.slug}): ${t.cardBlurb}`),
    '',
    '## Guides',
    '',
    ...GUIDES.map((g) => `- [${g.title}](${SITE}/guides/${g.slug}): ${g.cardBlurb}`),
    '',
    '## Breed profiles',
    '',
    ...breeds.map((b) => `- [${b.name}](${SITE}/breeds/${b.slug})`),
    '',
    '## Comparisons',
    '',
    ...comparisons.map((c) => `- [${c.title}](${SITE}/compare/${c.slug})`),
    '',
    '## About',
    '',
    `- [About PawLabs, sources and how AI is used](${SITE}/about)`,
    `- [Report a correction](${SITE}/contact#corrections)`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
