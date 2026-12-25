/**
 * Pictures for comparison articles: link previews, and the picture news feeds
 * such as Microsoft Start and Google Discover can show.
 *
 *   npx tsx scripts/generate-compare-cards.ts [--force] [--only=slug]
 *
 * public/share/compare/<slug>.jpg (1200x630) shows the first two breeds, which
 * on a ranking are its top two. No words, because feeds print the title beside
 * it; a head-to-head gets a small "vs". Articles with their own featured image
 * keep it.
 *
 * Generated, not committed. Runs in prebuild and redraws a picture only when
 * its breeds, their photos or this script have changed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { sharp, watermark } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const OUT_DIR = path.join(ROOT, 'public/share/compare');
const STATE = path.join(OUT_DIR, 'drawn.json');
const force = process.argv.includes('--force');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice('--only='.length);

type Breed = { slug: string; image?: { filename?: string } };
const res = await fetch(`${API}/comparisons?where[status][equals]=published&limit=500&depth=2`, { signal: AbortSignal.timeout(60000) });
if (!res.ok) throw new Error(`comparisons: ${res.status} ${res.statusText}`);
const comparisons = (await res.json()).docs as { slug: string; featuredImage?: unknown; breeds?: (Breed | string)[] }[];

const overlay = (vs: boolean): Buffer =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect x="597" width="6" height="630" fill="#FFFFFF"/>${
    // The logo, on a green plate over the join.
    `<rect x="478" y="556" width="244" height="58" rx="29" fill="#18503E"/>${watermark(688, 601, 34, 'white')}`
  }${
    vs ? '<g font-family="Outfit"><circle cx="600" cy="315" r="52" fill="#C2F030" stroke="#FFFFFF" stroke-width="6"/><text x="600" y="331" font-size="46" font-weight="800" text-anchor="middle" fill="#0A0F1A">vs</text></g>' : ''
  }</svg>`);

fs.mkdirSync(OUT_DIR, { recursive: true });
const scriptTime = fs.statSync(import.meta.filename).mtimeMs;
const drawn: Record<string, string> = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : {};
let written = 0;
let skipped = 0;
const without: string[] = [];
for (const c of comparisons) {
  if ((only && c.slug !== only) || c.featuredImage) continue;
  const breeds = (c.breeds ?? []).filter((b): b is Breed => typeof b !== 'string');
  const photos = breeds
    .map((b) => (b.image?.filename ? path.join(ROOT, 'public/media', b.image.filename) : ''))
    .filter((p) => p && fs.existsSync(p))
    .slice(0, 2);
  if (photos.length < 2) { without.push(c.slug); continue; }
  const out = path.join(OUT_DIR, `${c.slug}.jpg`);
  const key = [breeds.length === 2 ? 'vs' : 'list', ...photos.map((p) => path.basename(p))].join('|');
  if (!force && drawn[c.slug] === key && fs.existsSync(out) && fs.statSync(out).mtimeMs > Math.max(scriptTime, ...photos.map((p) => fs.statSync(p).mtimeMs))) { skipped++; continue; }
  const [left, right] = await Promise.all(photos.map((p) => sharp(p).resize(600, 630, { fit: 'cover' }).toBuffer()));
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#FFFFFF' } })
    .composite([{ input: left, left: 0, top: 0 }, { input: right, left: 600, top: 0 }, { input: overlay(breeds.length === 2), left: 0, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out);
  drawn[c.slug] = key;
  written++;
}
fs.writeFileSync(STATE, JSON.stringify(drawn));
console.log(`[compare-cards] ${written} written, ${skipped} up to date${without.length ? `, no photos for ${without.join(', ')}` : ''}`);
