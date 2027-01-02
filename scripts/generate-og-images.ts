/**
 * Render the branded share images for pages that have no photo of their own.
 *
 *   CHROME_BIN=/path/to/chrome npx tsx scripts/generate-og-images.ts [--force]
 *
 * Breed profiles and comparison articles use their own photo as the share
 * image. Everything else — the homepage, the quiz, the hubs, the calculators,
 * the legal pages — had none, so links to them unfurled on social media as a
 * bare headline with a blank rectangle.
 *
 * Each card is the page it links to in miniature: the same panel colour and
 * the same dog, standing on the bottom edge, with the headline in the site's
 * own typeface. They are laid out as HTML and photographed by headless Chrome,
 * because sharp cannot read the variable fonts in public/fonts. The dogs are
 * the web-sized cut-outs in public/art, made by scripts/build-site-art.ts.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { LOCKUP, lockupSvg } from '../src/lib/brand-mark';

const OUT_DIR = path.resolve(process.cwd(), 'public/og');
const ART_DIR = path.resolve(process.cwd(), 'public/art');
const FONT = path.resolve(process.cwd(), 'public/fonts/outfit-latin.woff2');
const CHROME = process.env.CHROME_BIN;
const W = 1200;
const H = 630;
const PAD = 64;

const force = process.argv.includes('--force');

interface CardSpec {
  /** File name, without extension. Referenced as /og/<name>.png */
  name: string;
  title: string;
  subtitle: string;
  /** Picture from public/art, without the width. */
  art: string;
  /** Show this file from public/ as a sheet of paper, instead of the art. */
  sheet?: string;
  /** Background. */
  ground: string;
  /** Light text, for a dark ground. */
  dark?: boolean;
  /** The picture runs along the whole bottom edge, with the words above it. */
  wide?: boolean;
  /** Width kept for the words; the picture gets the rest. */
  textWidth?: number;
}

const CARDS: CardSpec[] = [
  {
    name: 'guess-the-breed',
    title: 'Can you name these dogs?',
    subtitle: 'Guess the Breed: five new shadows every day.',
    art: 'shadows',
    ground: '#D9F28F',
    wide: true,
    textWidth: 1072,
  },
  {
    name: 'home',
    title: 'Every dog breed, scored the same way',
    subtitle: 'So comparisons actually mean something.',
    art: 'lineup',
    ground: '#18503E',
    dark: true,
    textWidth: 480,
  },
  {
    name: 'quiz',
    title: 'Which breed actually fits your life?',
    subtitle: 'Ten honest questions about your home, your week and your household.',
    art: 'quiz',
    ground: '#1C614A',
    dark: true,
    textWidth: 660,
  },
  {
    name: 'tools',
    title: 'Dog calculators that do the arithmetic properly',
    subtitle: 'Age, puppy weight, feeding, toxicity and pregnancy — the formulas vets use.',
    art: 'group-hound',
    ground: '#E4F5AD',
    textWidth: 620,
  },
  {
    name: 'breeds',
    title: 'Every breed, rated on the traits you live with',
    subtitle: 'Temperament, grooming, energy and health — scored, not described.',
    art: 'lineup',
    ground: '#CDEFE0',
    textWidth: 480,
  },
  {
    name: 'compare',
    title: 'Put any two breeds side by side',
    subtitle: 'Shedding, energy, trainability and apartment life, scored out of 10.',
    art: 'compare',
    ground: '#CBE6EE',
    textWidth: 500,
  },
  {
    name: 'dog-age-calculator',
    title: 'How old is your dog, really?',
    subtitle: 'The seven-year rule is wrong twice over. This one adjusts for size.',
    art: 'age',
    ground: '#CDEFE0',
    textWidth: 540,
  },
  {
    name: 'puppy-weight-calculator',
    title: 'How big will your puppy get?',
    subtitle: 'Predict adult weight from what your puppy weighs today.',
    art: 'puppy',
    ground: '#CBE6EE',
    textWidth: 700,
  },
  {
    name: 'dog-food-calculator',
    title: 'How much should your dog eat?',
    subtitle: 'Daily calories from the veterinary formula, converted into cups.',
    art: 'food',
    ground: '#F8E3B8',
    textWidth: 680,
  },
  {
    name: 'dog-chocolate-toxicity-calculator',
    title: 'Your dog ate chocolate. How bad is it?',
    subtitle: 'Work out the dose from the type, the amount and your dog’s weight.',
    art: 'chocolate',
    ground: '#F8D8D0',
    textWidth: 560,
  },
  {
    name: 'dog-pregnancy-calculator',
    title: 'When are the puppies due?',
    subtitle: 'Due date, whelping window and the full week-by-week timeline.',
    art: 'pregnancy',
    ground: '#E6D8EF',
    textWidth: 480,
  },
  {
    name: 'what-breed-is-my-dog',
    title: 'What breed is my dog?',
    subtitle: 'Upload a photo and see which breeds it looks like. Free, and photos are not stored.',
    art: 'identify',
    ground: '#BFF3DE',
    textWidth: 700,
  },
  {
    name: 'puppy-first-year-plan',
    title: "Your puppy's first year: a free plan to print",
    subtitle: 'Meals, vaccines, training and a fridge chart.',
    art: 'puppy',
    ground: '#CBE6EE',
    textWidth: 560,
  },
  {
    name: 'most-popular-dog-breeds-by-year',
    title: 'The most popular dog the year you were born',
    subtitle: "America's top ten breeds, 1970 to 2025.",
    art: 'group-non-sporting',
    ground: '#CFE4DA',
    textWidth: 600,
  },
  {
    name: 'westminster-winners-by-breed',
    title: 'Which dog breeds win Westminster?',
    subtitle: 'Five of America\'s ten favourites never have.',
    art: 'group-terrier',
    ground: '#F1DFC4',
    textWidth: 560,
  },
  {
    name: 'christmas-foods-for-dogs',
    title: 'What can dogs eat at Christmas?',
    subtitle: 'What to keep off the plate, and what is fine to share.',
    art: 'christmas',
    ground: '#F8D8D0',
    textWidth: 540,
  },
  {
    name: 'dog-breeds-a-to-z',
    title: 'Dog breeds by letter, from A to Z',
    subtitle: 'X is for Xoloitzcuintli. What about Q, U and Z?',
    art: 'group-toy',
    ground: '#CDEFE0',
    textWidth: 560,
  },
  {
    name: 'dog-breeds-that-look-alike',
    title: 'Dog breeds that look alike',
    subtitle: 'Husky or Malamute? The one thing to check for each pair.',
    art: 'group-hound',
    ground: '#F6E3B8',
    textWidth: 560,
  },
  {
    name: 'dogs-and-fireworks',
    title: 'Dogs and fireworks: what actually helps',
    subtitle: 'What worked for 1,225 owners, and what did not.',
    art: 'group-hound',
    ground: '#DDE3EC',
    textWidth: 560,
  },
  {
    // The guide's card since 28 December 2026. The one above stays for links shared before.
    name: 'fireworks-night-plan',
    title: 'Fireworks and a nervous dog? Print this plan',
    subtitle: 'One free page for the fridge. No sign-up.',
    art: 'group-hound',
    sheet: 'downloads/fireworks-night-preview.webp',
    ground: '#F6E3B8',
    textWidth: 600,
  },
  {
    name: 'dogs-scared-of-fireworks-by-breed',
    title: 'Which dog breeds are most afraid of fireworks?',
    subtitle: '75 breeds and varieties ranked, from 13,715 dogs.',
    art: 'group-terrier',
    ground: '#DDE3EC',
    textWidth: 560,
  },
  {
    name: 'dogs-scared-of-thunder-by-breed',
    title: 'Which dog breeds are most afraid of thunder?',
    subtitle: '75 breeds and varieties ranked, from 13,715 dogs.',
    art: 'group-working',
    ground: '#D9D6EA',
    textWidth: 560,
  },
  {
    name: 'zurich-and-new-york-dogs',
    title: 'Which dogs live in Zurich and New York?',
    subtitle: 'Counted from both cities’ dog registers.',
    art: 'group-toy',
    ground: '#F3DFE3',
    textWidth: 560,
  },
  {
    name: 'guides',
    title: 'Dog guides, written from the research',
    subtitle: 'Fireworks, foods, anxiety and allergies.',
    art: 'group-sporting',
    ground: '#DDE3EC',
    textWidth: 560,
  },
  {
    name: 'anxious-dog-breeds',
    title: 'Which dog breeds are most anxious?',
    subtitle: 'What a study of 13,700 dogs found.',
    art: 'group-herding',
    ground: '#DDE8E0',
    textWidth: 560,
  },
  {
    name: 'hypoallergenic-dogs',
    title: 'Do hypoallergenic dogs exist?',
    subtitle: 'What researchers found when they measured.',
    art: 'group-non-sporting',
    ground: '#E6D8EF',
    textWidth: 560,
  },
  {
    name: 'default',
    title: 'A dog breed encyclopedia built on real numbers',
    subtitle: 'Profiles, comparisons and calculators for people choosing or raising a dog.',
    art: 'lineup',
    ground: '#18503E',
    dark: true,
    textWidth: 480,
  },
];

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function cardHtml(spec: CardSpec): string {
  const widest = fs
    .readdirSync(ART_DIR)
    .map((f) => f.match(new RegExp(`^${spec.art}-(\\d+)\\.webp$`)))
    .filter((m) => m !== null)
    .sort((a, b) => Number(b[1]) - Number(a[1]))[0];
  if (!widest) throw new Error(`No picture called "${spec.art}" in public/art`);
  const textWidth = spec.textWidth ?? 620;
  const picture = spec.sheet ? path.resolve(process.cwd(), 'public', spec.sheet) : path.join(ART_DIR, widest[0]);

  return `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Outfit; src: url("file://${FONT}"); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; font-family: Outfit;
    background: ${spec.ground}; color: ${spec.dark ? '#fff' : '#0A0F1A'}; }
  div { position: absolute; left: ${PAD}px; top: 0; bottom: 70px; width: ${textWidth}px; display: flex; flex-direction: column; justify-content: center; }
  h1 { font-size: ${textWidth < 560 ? 80 : 88}px; line-height: 0.98; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance; }
  p { margin-top: 22px; font-size: 31px; line-height: 1.3; font-weight: 400; text-wrap: pretty; color: ${spec.dark ? '#DEFAF0' : '#2A3649'}; }
  svg { position: absolute; left: ${PAD}px; bottom: 40px; height: 44px; width: ${(44 * LOCKUP.width) / LOCKUP.height}px; }
  img { position: absolute; right: 40px; bottom: 0; max-width: ${W - PAD - textWidth - 50}px; max-height: ${H - 45}px; }
  ${spec.wide ? `div { top: 48px; bottom: auto; } p { margin-top: 12px; } img { left: ${PAD}px; right: auto; max-width: none; width: ${W - 2 * PAD}px; } svg { left: auto; bottom: auto; top: 158px; right: ${PAD}px; }` : ''}
  ${spec.sheet ? 'img { right: 84px; bottom: auto; top: 44px; width: 420px; max-width: none; max-height: none; border-radius: 10px; transform: rotate(3deg); box-shadow: 0 18px 50px rgba(10, 15, 26, 0.28); }' : ''}
  </style><img src="file://${picture}"><div><h1>${escapeXml(spec.title)}</h1><p>${escapeXml(spec.subtitle)}</p></div><svg viewBox="0 0 ${LOCKUP.width} ${LOCKUP.height}" xmlns="http://www.w3.org/2000/svg">${lockupSvg(spec.dark ? 'white' : 'colour')}</svg>`;
}

async function renderCard(spec: CardSpec, file: string) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
  try {
    const page = path.join(dir, 'card.html');
    const shot = path.join(dir, 'card.png');
    fs.writeFileSync(page, cardHtml(spec));
    execFileSync(CHROME!, ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${W},${H}`, `--screenshot=${shot}`, `file://${page}`], { stdio: 'ignore' });
    return await sharp(shot).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(file);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let written = 0;
  let skipped = 0;

  for (const spec of CARDS) {
    const file = path.join(OUT_DIR, `${spec.name}.png`);
    if (fs.existsSync(file) && !force) {
      skipped++;
      continue;
    }
    if (!CHROME) throw new Error('Set CHROME_BIN to a Chrome or Chromium binary.');
    const info = await renderCard(spec, file);
    console.log(`  ${spec.name.padEnd(36)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
    written++;
  }

  console.log(`[og] ${written} written, ${skipped} already present${skipped && !force ? ' (--force to redo)' : ''}`);
}

await main();
