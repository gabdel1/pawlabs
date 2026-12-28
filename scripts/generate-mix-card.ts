/**
 * "What do people guess your dog is?" card for owners of mixed dogs: one dot for
 * each of the 384 shelter dogs whose looks were compared with a DNA test.
 *
 *   npx tsx scripts/generate-mix-card.ts
 *
 * Gunter, Barber and Wynne 2018 (journal.pone.0202633), San Diego: staff matched
 * both main breeds for 40 of 384 dogs (10.4%) and at least one for 67.7%, or 260.
 * The paper also says 33.3% had none right, which is 128, not 124: hence "about".
 */
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const OUT = path.resolve(import.meta.dirname, '../docs/growth/facebook/mixed-dog-guess.png');
const W = 1080;
const H = 1350;
const GREEN = '#18503E';
const LIME = '#C6F135';
const PALE = '#8CC7B0';
const DARK = '#2C7159';
const BOTH = 40;
const AT_LEAST_ONE = 260;
const DOGS = 384;
const COLS = 24;

const text = (x: number, y: number, s: string, size: number, weight: number, fill = '#FFFFFF') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${xml(s)}</text>`;

const step = (W - 140) / COLS;
const dots = Array.from({ length: DOGS }, (_, i) =>
  `<circle cx="${70 + step * (i % COLS + 0.5)}" cy="${372 + step * Math.floor(i / COLS)}" r="14" fill="${i < BOTH ? LIME : i < AT_LEAST_ONE ? PALE : DARK}"/>`).join('');
const key = [
  [LIME, '40 dogs', 'both main breeds right'],
  [PALE, 'About 220', 'one breed right'],
  [DARK, 'About 125', 'none right'],
].map(([fill, n, label], i) => {
  const y = 1050 + i * 58;
  return `<circle cx="88" cy="${y - 13}" r="17" fill="${fill}"/>` + text(126, y, n, 40, 800) + text(340, y, label, 40, 500);
}).join('');

const body =
  text(70, 140, 'What do people guess', 72, 800) + text(70, 222, 'your dog is?', 72, 800, LIME) +
  text(70, 300, `Shelter staff judged ${DOGS} dogs by eye. Then came the DNA tests.`, 32, 500) +
  dots + key + text(70, H - 74, 'pawlabs.org', 32, 700) + text(70, H - 122, 'Gunter and others, PLOS ONE, 2018', 26, 500) + watermark(W - 70, H - 60, 64, 'white');
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${GREEN}"/><g font-family="Outfit">${body}</g></svg>`))
  .png({ palette: true })
  .toFile(OUT);
console.log('[mix-card] written');
