/**
 * Render a Pinterest pin for every breed, and the CSV to upload them in bulk.
 *
 *   npx tsx scripts/generate-pins.ts [--force] [--only=beagle]
 *   npx tsx scripts/generate-pins.ts --csv [--start=2026-12-02] [--per-day=7] [--board="Dog Breeds"]
 *
 * Pinterest's crawler fetched 610 pages here in a fortnight and sent four
 * visitors, because there were eighteen pins for it to show. Its audience is
 * the one this site is for — people choosing a dog — and a pin keeps
 * circulating for months, so this makes one per breed.
 *
 * Pins are 1000x1500 (the 2:3 ratio Pinterest favours): the breed photo on top,
 * and below it the name, four of its trait scores and its size and lifespan.
 * The scores are the ones on the profile — Low Shedding is shown the way the
 * profile shows it, 11 minus the stored shedding score.
 *
 * Output: public/pins/breeds/<slug>.jpg — generated, not committed. Runs in
 * prebuild and skips pins that already exist.
 *
 * --csv writes docs/growth/pinterest/breed-pins-N.csv in Pinterest's bulk
 * upload format (200 pins per file, its limit), scheduled --per-day from
 * --start. Each row points at the pin's public URL, so upload only after the
 * pins are deployed.
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { formatRange } from '../src/lib/range';

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const SITE = 'https://pawlabs.org';
const MEDIA_DIR = path.resolve(process.cwd(), 'public/media');
const OUT_DIR = path.resolve(process.cwd(), 'public/pins/breeds');
const CSV_DIR = path.resolve(process.cwd(), 'docs/growth/pinterest');

const W = 1000;
const H = 1500;
const PAD = 60;

const args = process.argv.slice(2);
const arg = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const force = args.includes('--force');
const only = arg('only');

const SIZE_LABELS: Record<string, string> = { small: 'Small', medium: 'Medium', large: 'Large', giant: 'Giant' };

/** The four a prospective owner asks about first. `flip` shows 11 minus the stored score. */
const PIN_TRAITS: { key: string; label: string; flip?: boolean }[] = [
  { key: 'energyLevel', label: 'Energy' },
  { key: 'trainability', label: 'Trainability' },
  { key: 'childFriendly', label: 'Good with kids' },
  { key: 'sheddingLevel', label: 'Low shedding', flip: true },
];

interface Breed {
  name: string;
  slug: string;
  shortDescription?: string;
  size?: string;
  updatedAt?: string;
  weightMin?: number;
  weightMax?: number;
  lifeExpectancyMin?: number;
  lifeExpectancyMax?: number;
  traits?: Record<string, number>;
  image?: { filename?: string };
}

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const measure = (text: string, size: number) => text.length * size * 0.6;

function wrap(text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let current = '';
  for (const word of text.split(' ')) {
    const candidate = current ? `${current} ${word}` : word;
    if (measure(candidate, size) > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function traitScores(breed: Breed): { label: string; score: number }[] {
  return PIN_TRAITS.flatMap((t) => {
    const v = breed.traits?.[t.key];
    return typeof v === 'number' ? [{ label: t.label, score: t.flip ? 11 - v : v }] : [];
  });
}

function panelSvg(breed: Breed): string {
  const maxWidth = W - PAD * 2;
  // Names run from "Pug" to "Nova Scotia Duck Tolling Retriever": size to fit
  // on two lines at most.
  let nameSize = 68;
  let nameLines = wrap(breed.name, nameSize, maxWidth);
  while (nameLines.length > 2 && nameSize > 34) {
    nameSize -= 4;
    nameLines = wrap(breed.name, nameSize, maxWidth);
  }
  const lead = nameSize * 1.1;
  const top = W; // the panel starts where the square photo ends
  const nameY = top + 122;
  const nameTspans = nameLines
    .map((line, i) => `<tspan x="${PAD}" dy="${i === 0 ? 0 : lead}">${escapeXml(line)}</tspan>`)
    .join('');

  const scores = traitScores(breed);
  const barsTop = nameY + (nameLines.length - 1) * lead + 58;
  // Whatever height is left between the name and the footer is shared out.
  const rowH = Math.min(58, (H - 86 - barsTop) / Math.max(scores.length, 1));
  const BAR_X = PAD + 300;
  const BAR_W = W - PAD - BAR_X - 90;
  const bars = scores
    .map((s, i) => {
      const y = barsTop + i * rowH;
      return `
    <text x="${PAD}" y="${y + 22}" font-size="27" fill="#FFF8F0">${escapeXml(s.label)}</text>
    <rect x="${BAR_X}" y="${y + 4}" width="${BAR_W}" height="20" rx="10" fill="#276570"/>
    <rect x="${BAR_X}" y="${y + 4}" width="${Math.max(20, (BAR_W * s.score) / 10)}" height="20" rx="10" fill="#4ECDC4"/>
    <text x="${W - PAD}" y="${y + 23}" font-size="27" font-weight="bold" fill="#FFF8F0" text-anchor="end">${s.score}/10</text>`;
    })
    .join('');

  const facts: string[] = [];
  if (breed.size) facts.push(SIZE_LABELS[breed.size] ?? breed.size);
  const weight = formatRange(breed.weightMin, breed.weightMax, ' lb');
  if (weight) facts.push(weight);
  const life = formatRange(breed.lifeExpectancyMin, breed.lifeExpectancyMax, ' yrs');
  if (life) facts.push(life);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#1B525C"/>
  <g font-family="DejaVu Sans">
    <text x="${PAD}" y="${top + 56}" font-size="22" font-weight="bold" fill="#4ECDC4" letter-spacing="2.4">DOG BREED PROFILE</text>
    <text x="${PAD}" y="${nameY}" font-size="${nameSize}" font-weight="bold" fill="#FFF8F0">${nameTspans}</text>
    ${bars}
    <text x="${PAD}" y="${H - 38}" font-size="24" fill="#BFE3DE">${escapeXml(facts.join('  ·  '))}</text>
    <text x="${W - PAD}" y="${H - 38}" font-size="24" font-weight="bold" fill="#4ECDC4" text-anchor="end">pawlabs.org</text>
  </g>
</svg>`;
}

async function fetchBreeds(): Promise<Breed[]> {
  const res = await fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=1&sort=name`);
  if (!res.ok) throw new Error(`breeds: ${res.status} ${res.statusText}`);
  return (await res.json()).docs as Breed[];
}

async function renderPins() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let breeds = await fetchBreeds();
  if (only) breeds = breeds.filter((b) => b.slug === only);

  let written = 0;
  let skipped = 0;
  let noPhoto = 0;
  let bytes = 0;
  for (const breed of breeds) {
    const filename = breed.image?.filename;
    const source = filename ? path.join(MEDIA_DIR, filename) : null;
    if (!source || !fs.existsSync(source)) { noPhoto++; continue; }
    const out = path.join(OUT_DIR, `${breed.slug}.jpg`);
    // Pins print scores and sizes, so redraw one when its breed has been edited since.
    const current = fs.existsSync(out) && fs.statSync(out).mtimeMs > Date.parse(breed.updatedAt ?? '');
    if (current && !force) { skipped++; continue; }

    const photo = await sharp(source).resize(W, W, { fit: 'cover', position: 'centre' }).toBuffer();
    const info = await sharp(Buffer.from(panelSvg(breed)))
      .composite([{ input: photo, left: 0, top: 0 }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(out);
    bytes += info.size;
    written++;
  }
  console.log(
    `[pins] ${written} written${written ? ` (avg ${Math.round(bytes / written / 1024)} KB)` : ''}, ` +
      `${skipped} already present${skipped && !force ? ' (--force to redo)' : ''}, ${noPhoto} breeds have no photo`,
  );
}

const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

/** Pinterest's bulk-upload columns, in its order. */
const CSV_HEADER = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'];

async function writeCsv() {
  const board = arg('board') ?? 'Dog Breeds';
  const perDay = Math.max(1, Number(arg('per-day')) || 7);
  const start = arg('start') ? new Date(`${arg('start')}T00:00:00Z`) : new Date(Date.now() + 86400000);
  if (Number.isNaN(start.getTime())) throw new Error('--start must be YYYY-MM-DD');

  const breeds = (await fetchBreeds()).filter((b) => fs.existsSync(path.join(OUT_DIR, `${b.slug}.jpg`)));
  // Alphabetical order would post twenty terriers in a row; a fixed stride
  // through the list mixes the groups and is the same on every run.
  const order = breeds.map((_, i) => breeds[(i * 37) % breeds.length]);
  if (new Set(order).size !== breeds.length) throw new Error('stride does not cover the list — pick one coprime with its length');

  const rows = order.map((b, i) => {
    const scores = traitScores(b).map((s) => `${s.label} ${s.score}/10`).join(', ');
    const description = [
      b.shortDescription?.trim(),
      scores ? `PawLabs scores: ${scores}.` : '',
      'Full profile with temperament, health, grooming and who the breed suits.',
    ].filter(Boolean).join(' ').slice(0, 500);
    const day = new Date(start.getTime() + Math.floor(i / perDay) * 86400000).toISOString().slice(0, 10);
    return [
      `${b.name}: temperament, size, shedding and care`.slice(0, 100),
      `${SITE}/pins/breeds/${b.slug}.jpg`,
      board,
      '',
      description,
      `${SITE}/breeds/${b.slug}?from=pinterest`,
      day,
      [b.name.toLowerCase(), 'dog breeds', 'dog breed guide', `${b.name.toLowerCase()} temperament`].join(','),
    ];
  });

  fs.mkdirSync(CSV_DIR, { recursive: true });
  for (const f of fs.readdirSync(CSV_DIR).filter((f) => /^breed-pins-\d+\.csv$/.test(f))) fs.rmSync(path.join(CSV_DIR, f));
  const FILE_SIZE = 200;
  for (let n = 0; n * FILE_SIZE < rows.length; n++) {
    const chunk = rows.slice(n * FILE_SIZE, (n + 1) * FILE_SIZE);
    const file = path.join(CSV_DIR, `breed-pins-${n + 1}.csv`);
    fs.writeFileSync(file, [CSV_HEADER, ...chunk].map((r) => r.map(csvCell).join(',')).join('\n') + '\n');
    console.log(`[pins] ${path.relative(process.cwd(), file)}: ${chunk.length} pins, ${chunk[0][6]} to ${chunk.at(-1)![6]}`);
  }
  console.log(`[pins] board "${board}", ${perDay} a day from ${start.toISOString().slice(0, 10)}`);
}

await (args.includes('--csv') ? writeCsv() : renderPins());
