/**
 * The top ten breeds of every year since 1970 as one still chart, for posting
 * where a video does not suit. One row per breed, one column per year, and the
 * shade is the place, so fads are short bursts and favourites are long bars.
 *
 *   npx tsx scripts/generate-rank-chart.ts
 *
 * Writes docs/growth/reddit/dog-breed-ranks-1970-2025.png. Attached by hand;
 * nothing on the site uses it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs/growth/reddit');
const data: { years: { year: number; top: { breed: string }[] }[] } = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/breed-popularity.json'), 'utf8'),
);

const W = 1600;
const H = 1900;
const LEFT = 420;
const COL = 20;
const TOP = 342;
const ROW = 47;
const INK = '#17211D';
const MUTED = '#52625B';
/** Highest place in each band, its colour and its name in the key. */
const BANDS: [max: number, colour: string, name: string][] = [
  [1, '#F08A00', 'No. 1'],
  [3, '#12493A', '2nd or 3rd'],
  [6, '#4C9A7F', '4th to 6th'],
  [10, '#B3D9CA', '7th to 10th'],
];
const NAMES: Record<string, string> = {
  'German Shorthaired Pointer': 'German Sh. Pointer',
  'Pembroke Welsh Corgi': 'Pembroke Corgi',
  'Chinese Shar-Pei': 'Shar-Pei',
};

const first = data.years[0].year;
const last = data.years[data.years.length - 1].year;
const x = (year: number) => LEFT + (year - first) * COL;

const ranks = new Map<string, Map<number, number>>();
for (const { year, top } of data.years)
  top.forEach(({ breed }, i) => {
    if (!ranks.has(breed)) ranks.set(breed, new Map());
    ranks.get(breed)!.set(year, i + 1);
  });

const start = (b: string) => Math.min(...ranks.get(b)!.keys());
const breeds = [...ranks.keys()].sort((a, b) => start(a) - start(b) || ranks.get(b)!.size - ranks.get(a)!.size);
const bottom = TOP + breeds.length * ROW;

const rows = breeds
  .map((b, i) => {
    const top = TOP + i * ROW;
    const cells = [...ranks.get(b)!]
      .map(([year, r]) => `<rect x="${x(year) + 1}" y="${top + 5}" width="${COL - 2}" height="${ROW - 10}" fill="${BANDS.find(([max]) => r <= max)![1]}"/>`)
      .join('');
    const led = [...ranks.get(b)!.values()].includes(1);
    return `<rect x="${LEFT}" y="${top + 5}" width="${(last - first + 1) * COL}" height="${ROW - 10}" fill="#F3F6F5"/>${cells}<text x="${LEFT - 18}" y="${top + 34}" font-size="32" font-weight="${led ? 800 : 500}" fill="${INK}" text-anchor="end">${xml(NAMES[b] ?? b)}</text>`;
  })
  .join('');

const years = [1970, 1980, 1990, 2000, 2010, 2020];
let kx = LEFT;
const key = BANDS.map(([, colour, name]) => {
  const out = `<rect x="${kx}" y="212" width="34" height="34" fill="${colour}"/><text x="${kx + 46}" y="240" font-size="31" fill="${INK}">${name}</text>`;
  kx += 46 + name.length * 17 + 44;
  return out;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#FFFFFF"/><g font-family="Outfit">
  <text x="60" y="104" font-size="59" font-weight="800" fill="${INK}">America’s ten most popular dog breeds, 1970 to 2025</text>
  <text x="60" y="158" font-size="34" fill="${MUTED}">Each year’s top ten by American Kennel Club registrations</text>
  ${key}
  ${rows}
  ${years.map((v) => `<line x1="${x(v)}" x2="${x(v)}" y1="${TOP - 8}" y2="${bottom + 8}" stroke="#17211D" stroke-opacity="0.22" stroke-width="2"/><text x="${x(v)}" y="${TOP - 24}" font-size="31" font-weight="600" fill="${MUTED}" text-anchor="middle">${v}</text><text x="${x(v)}" y="${bottom + 42}" font-size="31" font-weight="600" fill="${MUTED}" text-anchor="middle">${v}</text>`).join('')}
  <text x="60" y="${H - 136}" font-size="28" fill="${MUTED}">Pedigree dogs newly registered with the AKC, not all dogs. All sizes of Poodle count as one breed.</text>
  <text x="60" y="${H - 96}" font-size="28" fill="${MUTED}">Data: 1970 to 2005, Ghirlanda, Acerbi and Herzog (figshare).</text>
  <text x="60" y="${H - 56}" font-size="28" fill="${MUTED}">2006 to 2025, American Kennel Club.</text>
  ${watermark(W - 60, H - 48, 48)}
</g></svg>`;

fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, 'dog-breed-ranks-1970-2025.png');
await sharp(Buffer.from(svg), { density: 108 }).png({ palette: true }).toFile(file);
console.log('[rank-chart]', breeds.length, 'breeds', file);
