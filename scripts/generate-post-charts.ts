/**
 * Plain charts to attach to posts in breed groups: one breed against all dogs
 * in the Helsinki survey, bars from 0 to 100%, no dog pictures.
 *
 *   npx tsx scripts/generate-post-charts.ts
 *
 * Writes docs/growth/facebook/<breed>-<noise>.png. Committed, because they are
 * attached by hand; nothing on the site uses them.
 */
import fs from 'node:fs';
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs/growth/facebook');

const CHARTS: [noise: 'firework' | 'thunder', slug: string, plural: string][] = [
  ['firework', 'cairn-terrier', 'Cairn Terriers'],
  ['firework', 'samoyed', 'Samoyeds'],
  ['firework', 'pembroke-welsh-corgi', 'Pembroke Welsh Corgis'],
  ['thunder', 'lagotto-romagnolo', 'Lagotto Romagnolos'],
  ['firework', 'jack-russell-terrier', 'Jack Russell Terriers'],
  ['thunder', 'soft-coated-wheaten-terrier', 'Soft Coated Wheaten Terriers'],
  ['firework', 'french-bulldog', 'French Bulldogs'],
  ['firework', 'golden-retriever', 'Golden Retrievers'],
  ['firework', 'german-shepherd-dog', 'German Shepherds'],
  ['firework', 'labrador-retriever', 'Labrador Retrievers'],
  ['firework', 'shetland-sheepdog', 'Shelties'],
  ['firework', 'collie', 'Rough Collies'],
  ['firework', 'bearded-collie', 'Bearded Collies'],
  ['firework', 'lagotto-romagnolo', 'Lagotto Romagnolos'],
  ['firework', 'border-terrier', 'Border Terriers'],
];

const X = 80;
const W = 920;
const INK = '#17211D';
const MUTED = '#5B6B64';

fs.mkdirSync(OUT, { recursive: true });
for (const [noise, slug, plural] of CHARTS) {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, `src/data/${noise}-fear.json`), 'utf8'));
  const breed = data.breeds.find((b: { slug: string }) => b.slug === slug);
  const all = data.allDogs;
  const bar = (y: number, label: string, pct: number, count: string, fill: string) => `
    <text x="${X}" y="${y}" font-size="40" font-weight="700" fill="${INK}">${xml(label)}</text>
    <text x="${X + W}" y="${y}" font-size="64" font-weight="800" fill="${INK}" text-anchor="end">${Math.round(pct)}%</text>
    <rect x="${X}" y="${y + 26}" width="${W}" height="44" rx="6" fill="#E8ECEA"/>
    <rect x="${X}" y="${y + 26}" width="${(W * pct) / 100}" height="44" rx="6" fill="${fill}"/>
    <text x="${X}" y="${y + 112}" font-size="28" fill="${MUTED}">${xml(count)}</text>`;
  const body = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080"><rect width="1080" height="1080" fill="#FFFFFF"/><g font-family="Outfit">
    <text x="${X}" y="140" font-size="56" font-weight="800" fill="${INK}">Often afraid of ${noise === 'firework' ? 'fireworks' : 'thunder'}</text>
    <text x="${X}" y="192" font-size="30" fill="${MUTED}">Share of dogs, as reported by their owners in Finland</text>
    ${bar(350, plural, breed.pct, `${breed.often} of ${breed.dogs} dogs. Likely range ${breed.low} to ${breed.high}%`, '#1F7A5C')}
    ${bar(600, 'All dogs in the survey', all.pct, `${all.often.toLocaleString('en-GB')} of ${all.dogs.toLocaleString('en-GB')} dogs`, '#8A9892')}
    <line x1="${X}" x2="${X + W}" y1="830" y2="830" stroke="#D5DCD9" stroke-width="2"/>
    <text x="${X}" y="886" font-size="26" fill="${MUTED}">“Often” means at least 40 to 60% of the time. The likely range is a 95%</text>
    <text x="${X}" y="922" font-size="26" fill="${MUTED}">interval. Data: Salonen et al. 2020, Scientific Reports (CC BY 4.0).</text>
    <text x="${X}" y="958" font-size="26" fill="${MUTED}">Breed count: pawlabs.org</text>
    ${watermark(X + W, 1040, 48)}
  </g></svg>`;
  await sharp(Buffer.from(body)).png({ palette: true }).toFile(path.join(OUT, `${slug}-${noise === 'firework' ? 'fireworks' : 'thunder'}.png`));
}
console.log(`[post-charts] ${CHARTS.length} written`);
