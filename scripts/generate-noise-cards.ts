/**
 * Pictures of each breed's fear of fireworks and thunder, for sharing.
 *
 *   npx tsx scripts/generate-noise-cards.ts [--force] [--only=beagle]
 *   npx tsx scripts/generate-noise-cards.ts --csv [--start=2026-12-25] [--per-day=10] [--board="Dog Breeds"]
 *
 * Two per breed: public/share/noise/<id>.jpg (1200x630, the link preview of
 * /noise-fear/<id>) and public/pins/noise/<id>.jpg (1000x1500, for Pinterest).
 * Generated, not committed. Runs in prebuild and redraws a picture only when
 * its photo, the data or this script is newer.
 *
 * --csv writes docs/growth/pinterest/noise-pins.csv in Pinterest's bulk upload
 * format. Upload it only after the pictures are live.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NOISE_AVERAGE, NOISE_CARDS, wholePct, type NoiseCard } from '../src/lib/noise-cards';

const ROOT = path.resolve(import.meta.dirname, '..');
const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const SITE = 'https://pawlabs.org';
const MEDIA_DIR = path.join(ROOT, 'public/media');
const WIDE_DIR = path.join(ROOT, 'public/share/noise');
const TALL_DIR = path.join(ROOT, 'public/pins/noise');
const CSV_FILE = path.join(ROOT, 'docs/growth/pinterest/noise-pins.csv');
const INPUTS = [import.meta.filename, ...['firework', 'thunder'].map((k) => path.join(ROOT, `src/data/${k}-fear.json`))];

/** The percentage a full bar stands for. */
const SCALE = 60;

const args = process.argv.slice(2);
const arg = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

// librsvg finds fonts through fontconfig: point it at the vendored Outfit
// before sharp loads, as generate-share-cards.ts does.
const confDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pawlabs-fonts-'));
fs.writeFileSync(
  path.join(confDir, 'fonts.conf'),
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${path.join(ROOT, 'scripts/assets')}</dir><dir>/usr/share/fonts</dir><cachedir>${confDir}/cache</cachedir></fontconfig>`,
);
process.env.FONTCONFIG_FILE = path.join(confDir, 'fonts.conf');
const { default: sharp } = await import('sharp');

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Break a name into lines that fit, shrinking the type if two are not enough. */
function fitName(name: string, size: number, maxWidth: number): { lines: string[]; size: number } {
  for (let s = size; ; s -= 4) {
    const lines: string[] = [];
    for (const word of name.split(' ')) {
      const last = lines.at(-1);
      if (last !== undefined && (last.length + 1 + word.length) * s * 0.56 <= maxWidth) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    if ((lines.length <= 2 && lines.every((l) => l.length * s * 0.56 <= maxWidth)) || s <= 36) return { lines, size: s };
  }
}

/** Two bars, each with the all-dog average marked. */
function bars(card: NoiseCard, x: number, y: number, w: number, gap: number, k: number): string {
  return (['fireworks', 'thunder'] as const)
    .map((noise, i) => {
      const top = y + i * gap;
      const avg = NOISE_AVERAGE[noise];
      const avgX = x + (w * avg) / SCALE;
      return `
    <text x="${x}" y="${top}" font-size="${30 * k}" font-weight="700" fill="#FFFFFF">${noise === 'fireworks' ? 'Fireworks' : 'Thunder'}</text>
    <text x="${x + w}" y="${top}" font-size="${46 * k}" font-weight="800" fill="#C2F030" text-anchor="end">${wholePct(card[noise])}%</text>
    <rect x="${x}" y="${top + 18 * k}" width="${w}" height="${18 * k}" rx="${9 * k}" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="${x}" y="${top + 18 * k}" width="${Math.max(18 * k, (w * card[noise].pct) / SCALE)}" height="${18 * k}" rx="${9 * k}" fill="#C2F030"/>
    <rect x="${avgX - 1.5}" y="${top + 11 * k}" width="3" height="${32 * k}" fill="#FFFFFF"/>
    <text x="${avgX}" y="${top + 66 * k}" font-size="${20 * k}" font-weight="600" fill="#BFF3DE" text-anchor="middle">all dogs ${Math.round(avg)}%</text>`;
    })
    .join('');
}

const nameText = (n: { lines: string[]; size: number }, x: number, y: number) =>
  n.lines.map((l, i) => `<text x="${x}" y="${y + i * n.size * 1.05}" font-size="${n.size}" font-weight="800" fill="#FFFFFF">${xml(l)}</text>`).join('');

const svg = (w: number, h: number, body: string) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#18503E"/><g font-family="Outfit">${body}</g></svg>`);

function wideSvg(card: NoiseCard): Buffer {
  const x = 48;
  const w = 474;
  const name = fitName(card.name, 60, w);
  const nameY = name.lines.length > 1 ? 150 : 176;
  return svg(1200, 630, `
    <text x="${x}" y="82" font-size="23" font-weight="700" fill="#C2F030" letter-spacing="1">HOW MANY ARE OFTEN AFRAID?</text>
    ${nameText(name, x, nameY)}
    ${bars(card, x, 308, w, 128, 1)}
    <text x="${x}" y="580" font-size="20" font-weight="600" fill="#BFF3DE">Survey of ${card.dogs} dogs of this breed</text>
    <text x="${x + w}" y="580" font-size="24" font-weight="800" fill="#FFFFFF" text-anchor="end">pawlabs.org</text>`);
}

function tallSvg(card: NoiseCard): Buffer {
  const x = 70;
  const w = 860;
  let name = fitName(card.name, 78, w);
  if (name.lines.length > 1) name = fitName(card.name, 62, w);
  const nameY = name.lines.length > 1 ? 1032 : 1062;
  return svg(1000, 1500, `
    <text x="${x}" y="960" font-size="30" font-weight="700" fill="#C2F030" letter-spacing="1.5">HOW MANY ARE OFTEN AFRAID?</text>
    ${nameText(name, x, nameY)}
    ${bars(card, x, 1196, w, 134, 1.15)}
    <text x="${x}" y="1462" font-size="26" font-weight="600" fill="#BFF3DE">Survey of ${card.dogs} dogs of this breed</text>
    <text x="${x + w}" y="1462" font-size="33" font-weight="800" fill="#FFFFFF" text-anchor="end">pawlabs.org</text>`);
}

const stale = (out: string, photo: string) =>
  !fs.existsSync(out) || [photo, ...INPUTS].some((f) => fs.statSync(f).mtimeMs > fs.statSync(out).mtimeMs);

async function render() {
  for (const dir of [WIDE_DIR, TALL_DIR]) fs.mkdirSync(dir, { recursive: true });
  const res = await fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=1&sort=name`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`breeds: ${res.status} ${res.statusText}`);
  const docs = (await res.json()).docs as { slug: string; image?: { filename?: string } }[];
  const photos = new Map(docs.map((d) => [d.slug, d.image?.filename]));

  let written = 0;
  let skipped = 0;
  const missing: string[] = [];
  // Photos are square. The wide card shows all of one; the tall card loses only
  // the top tenth, so no dog is cut off.
  for (const card of NOISE_CARDS) {
    if (arg('only') && card.id !== arg('only')) continue;
    const filename = photos.get(card.slug);
    const photo = filename ? path.join(MEDIA_DIR, filename) : '';
    if (!photo || !fs.existsSync(photo)) { missing.push(card.id); continue; }
    const jobs = [
      { out: path.join(WIDE_DIR, `${card.id}.jpg`), svg: wideSvg, w: 630, h: 630, left: 570 },
      { out: path.join(TALL_DIR, `${card.id}.jpg`), svg: tallSvg, w: 1000, h: 900, left: 0 },
    ];
    for (const job of jobs) {
      if (!args.includes('--force') && !stale(job.out, photo)) { skipped++; continue; }
      const panel = await sharp(photo).resize(job.w, job.h, { fit: 'cover', position: 'south' }).toBuffer();
      await sharp(job.svg(card)).composite([{ input: panel, left: job.left, top: 0 }]).jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(job.out);
      written++;
    }
  }
  console.log(`[noise-cards] ${written} written, ${skipped} up to date, ${NOISE_CARDS.length} breeds`);
  // The share pages point at these files, so a gap is a broken image.
  if (missing.length) throw new Error(`no photo for ${missing.join(', ')}`);
}

const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

function writeCsv() {
  const perDay = Math.max(1, Number(arg('per-day')) || 10);
  const start = new Date(`${arg('start') ?? new Date(Date.now() + 86400000).toISOString().slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) throw new Error('--start must be YYYY-MM-DD');
  const rows = NOISE_CARDS.map((c, i) => [
    `${c.name}: scared of fireworks and thunder?`.slice(0, 100),
    `${SITE}/pins/noise/${c.id}.jpg`,
    arg('board') ?? 'Dog Breeds',
    '',
    `${wholePct(c.fireworks)}% of the ${c.dogs} dogs of this breed in a Finnish survey were often afraid of fireworks, against ${Math.round(NOISE_AVERAGE.fireworks)}% of all dogs. For thunder it was ${wholePct(c.thunder)}%, against ${Math.round(NOISE_AVERAGE.thunder)}%. See how 75 breeds and varieties compare, and what helps a frightened dog.`,
    `${SITE}/noise-fear/${c.id}?from=pinterest`,
    new Date(start.getTime() + Math.floor(i / perDay) * 86400000).toISOString().slice(0, 10),
    [c.name.toLowerCase().replace(/,/g, ''), 'dogs and fireworks', 'dog scared of fireworks', 'dog scared of thunder'].join(','),
  ]);
  const header = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'];
  fs.writeFileSync(CSV_FILE, [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n');
  console.log(`[noise-cards] ${path.relative(ROOT, CSV_FILE)}: ${rows.length} pins, ${rows[0][6]} to ${rows.at(-1)![6]}`);
}

if (args.includes('--csv')) writeCsv();
else await render();
fs.rmSync(confDir, { recursive: true, force: true });
