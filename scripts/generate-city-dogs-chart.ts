/**
 * The picture for New York's project gallery: how common ten breeds are in
 * Zurich and New York, from src/data/city-dogs.json.
 *
 *   npx tsx scripts/generate-city-dogs-chart.ts
 *
 * Writes docs/growth/city-dogs-chart.png. Attached by hand to the submission.
 */
import fs from 'node:fs';
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/city-dogs.json'), 'utf8'));

const W = 1600;
const H = 1000;
const INK = '#17211D';
const MUTED = '#52625B';
const ZURICH = '#0B7F5B';
const NEW_YORK = '#CF7415';
const LEFT = 440;
const TOP = 252;
const ROW = 62;
const SCALE = 210;

const zTotal = data.zurich.total.at(-1);
const breeds = data.breeds
  .map((b: any) => ({ name: b.name.replace(/ \(.*/, '').replace(' and small spitz', ', small spitz'), z: (100 * b.zurich.at(-1)) / zTotal, ny: (100 * b.newYork) / data.newYork.total }))
  .sort((a: any, b: any) => Math.max(b.z, b.ny) - Math.max(a.z, a.ny))
  .slice(0, 10);

const bar = (y: number, v: number, colour: string) =>
  `<path d="M${LEFT} ${y}h${(v * SCALE - 4).toFixed(1)}a4 4 0 0 1 4 4v13a4 4 0 0 1 -4 4h-${(v * SCALE - 4).toFixed(1)}z" fill="${colour}"/><text x="${LEFT + v * SCALE + 12}" y="${y + 19}" font-size="24" font-weight="600" fill="${INK}">${v.toFixed(1)}%</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#FFFFFF"/><g font-family="Outfit">
  <text x="60" y="98" font-size="60" font-weight="800" fill="${INK}">Which dogs live in Zurich and New York?</text>
  <text x="60" y="148" font-size="31" fill="${MUTED}">Share of each city’s registered dogs: the ten biggest of 24 breeds compared</text>
  <rect x="${LEFT}" y="186" width="28" height="28" fill="${ZURICH}"/><text x="${LEFT + 40}" y="209" font-size="28" fill="${INK}">Zurich, end of 2025</text>
  <rect x="${LEFT + 340}" y="186" width="28" height="28" fill="${NEW_YORK}"/><text x="${LEFT + 380}" y="209" font-size="28" fill="${INK}">New York, 2026</text>
  ${breeds.map((b: any, i: number) => `<text x="${LEFT - 20}" y="${TOP + i * ROW + 32}" font-size="29" font-weight="600" fill="${INK}" text-anchor="end">${xml(b.name)}</text>${bar(TOP + i * ROW, b.z, ZURICH)}${bar(TOP + i * ROW + 23, b.ny, NEW_YORK)}`).join('')}
  <text x="60" y="${H - 66}" font-size="24" fill="${MUTED}">Dogs recorded as a single breed. Poodles and Dachshunds include all sizes.</text>
  <text x="60" y="${H - 32}" font-size="24" fill="${MUTED}">Data: Open Data Zürich; NYC Dog Licensing Dataset, NYC Open Data.</text>
  ${watermark(W - 60, H - 32, 48)}
</g></svg>`;

const file = path.join(ROOT, 'docs/growth/city-dogs-chart.png');
await sharp(Buffer.from(svg), { density: 108 }).png({ palette: true }).toFile(file);
console.log('[city-dogs-chart]', breeds.map((b: any) => `${b.name} ${b.z.toFixed(1)}/${b.ny.toFixed(1)}`).join('; '));
