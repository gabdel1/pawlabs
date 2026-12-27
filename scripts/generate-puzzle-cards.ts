/**
 * Puzzle pictures for the PawLabs Facebook page (docs/growth/facebook-puzzles.md).
 *
 *   npx tsx scripts/generate-puzzle-cards.ts
 *
 * Writes docs/growth/facebook/puzzle-*. The photos in puzzle-photos/ are real dogs,
 * public domain or CC0 from Wikimedia Commons; the notes name each file.
 */
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const DIR = path.resolve(import.meta.dirname, '../docs/growth/facebook');
const W = 1080;
const H = 1350;
const INK = '#17211D';
const MUTED = '#5B6B64';
const GREEN = '#18503E';
const LIME = '#C6F135';

const text = (x: number, y: number, s: string, size: number, weight = 800, fill = INK, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${xml(s)}</text>`;
const badge = (x: number, y: number, s: string, fill = LIME, ink = GREEN) =>
  `<circle cx="${x}" cy="${y}" r="46" fill="${fill}"/>` + text(x, y + 19, s, 54, 800, ink, 'middle');
const wrap = (body: string, bg: string) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${bg ? `<rect width="${W}" height="${H}" fill="${bg}"/>` : ''}<g font-family="Outfit">${body}</g></svg>`);
const tile = (file: string, w: number, h: number) => sharp(path.join(DIR, 'puzzle-photos', file)).resize(w, h).toBuffer();

/** Photos over a white card, with the letters drawn on top of them. */
async function photos(name: string, title: string[], sub: string, tiles: { file: string; x: number; y: number; w: number; h: number }[]) {
  const top = wrap(title.map((l, i) => text(60, 116 + i * 74, l, 68)).join('') + text(60, 116 + title.length * 74 - 14, sub, 34, 400, MUTED) + watermark(W - 60, H - 42, 60) + text(60, H - 56, 'pawlabs.org', 30, 700, '#1F7A5C'), '#FFFFFF');
  const letters = wrap(tiles.map((t, i) => badge(t.x + 66, t.y + t.h - 66, 'ABCD'[i])).join(''), '');
  await sharp(top)
    .composite([...(await Promise.all(tiles.map(async (t) => ({ input: await tile(t.file, t.w, t.h), left: t.x, top: t.y })))), { input: letters, left: 0, top: 0 }])
    .jpeg({ quality: 90 })
    .toFile(path.join(DIR, `puzzle-${name}.jpg`));
}

/** Lettered answers on dark green. */
async function choices(name: string, title: string[], options: string[]) {
  const step = options.length === 3 ? 200 : 165;
  const y0 = 230 + title.length * 80;
  await sharp(wrap(
    title.map((l, i) => text(70, 150 + i * 80, l, 70, 800, '#FFFFFF')).join('') +
      options.map((o, i) => {
        const y = y0 + i * step;
        return `<rect x="70" y="${y - 65}" width="${W - 140}" height="130" rx="24" fill="#246B54"/>` + badge(146, y, 'ABCD'[i]) + text(226, y + 20, o, 58, 700, '#FFFFFF');
      }).join('') +
      watermark(W - 70, H - 50, 64, 'white') + text(70, H - 64, 'pawlabs.org', 32, 700, '#FFFFFF'), GREEN))
    .png({ palette: true })
    .toFile(path.join(DIR, `puzzle-${name}.png`));
}

/** The answer to an animated puzzle: the whole photo, for the comment the next evening. */
async function answer(file: string, breed: string, fact: string) {
  const h = 1080;
  const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}"><rect width="${W}" height="${h}" fill="${GREEN}"/><g font-family="Outfit">${
    text(60, 112, `It's a ${breed}`, 80, 800, LIME) + text(60, 176, fact, 36, 500, '#FFFFFF') + watermark(W - 60, h - 46, 60, 'white') + text(60, h - 60, 'pawlabs.org', 32, 700, '#FFFFFF')
  }</g></svg>`);
  await sharp(card).composite([{ input: await tile(`${file}.jpg`, W, 720), left: 0, top: 220 }]).jpeg({ quality: 90 }).toFile(path.join(DIR, `puzzle-answer-${file}.jpg`));
}

await photos('1-husky-malamute', ['Which one is the Husky?'], 'The other is an Alaskan Malamute.', [
  { file: 'malamute.jpg', x: 0, y: 230, w: 535, h: 960 },
  { file: 'siberian-husky.jpg', x: 545, y: 230, w: 535, h: 960 },
]);
await photos('2-close-up', ['Can you name all four?'], 'Four breeds, one clue each.', [
  { file: 'basset-ear.jpg', x: 0, y: 210, w: 535, h: 500 },
  { file: 'pug-brow.jpg', x: 545, y: 210, w: 535, h: 500 },
  { file: 'crested-hair.jpg', x: 0, y: 720, w: 535, h: 500 },
  { file: 'borzoi-nose.jpg', x: 545, y: 720, w: 535, h: 500 },
]);
await choices('3-true-name', ['Only one of these', 'comes from the place', 'in its name. Which?'], ['Great Dane', 'Australian Shepherd', 'Norwegian Elkhound']);
await choices('4-not-a-terrier', ['One of these is not', 'a true terrier.', 'Which one?'], ['Airedale Terrier', 'Border Terrier', 'Tibetan Terrier', 'Cairn Terrier']);
await answer('bull-terrier', 'Bull Terrier', "The long, egg-shaped head gives it away.");
await answer('leonberger', 'Leonberger', 'A German giant, made to be a companion.');
await answer('saluki', 'Saluki', 'Among the oldest dog breeds.');
await answer('doberman', 'Doberman', 'With the ears and tail it was born with.');
console.log('[puzzle-cards] 8 written');
