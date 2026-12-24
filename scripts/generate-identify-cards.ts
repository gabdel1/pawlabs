/**
 * Link previews for shared breed identifier results.
 *
 *   npx tsx scripts/generate-identify-cards.ts [--force] [--only=beagle]
 *
 * public/share/identify/<slug>.jpg (1200x630) is the og:image of
 * /what-breed-is-my-dog/<slug>. It shows the breed's own photo, never the
 * visitor's: their photo is not stored, so it cannot appear in a link preview.
 *
 * Generated, not committed. Runs in prebuild and redraws a picture only when
 * its photo or this script is newer.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fitName, nameText, sharp, svg } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const OUT_DIR = path.join(ROOT, 'public/share/identify');
const force = process.argv.includes('--force');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice('--only='.length);

const cardSvg = (breed: string): Buffer => {
  const x = 48;
  const name = fitName(breed, 72, 474);
  return svg(1200, 630, `
    <text x="${x}" y="82" font-size="23" font-weight="700" fill="#C2F030" letter-spacing="1">THIS DOG’S CLOSEST MATCH</text>
    ${nameText(name, x, name.lines.length > 1 ? 172 : 196)}
    <text x="${x}" y="392" font-size="46" font-weight="800" fill="#C2F030">What breed is yours?</text>
    <text x="${x}" y="442" font-size="27" font-weight="600" fill="#BFF3DE">Upload a photo and find out. Free.</text>
    <text x="${x}" y="580" font-size="24" font-weight="800" fill="#FFFFFF">pawlabs.org</text>`);
};

const res = await fetch(`${API}/breeds?where[status][equals]=published&where[petType][equals]=dog&limit=500&depth=1&sort=name`, { signal: AbortSignal.timeout(20000) });
if (!res.ok) throw new Error(`breeds: ${res.status} ${res.statusText}`);
const breeds = (await res.json()).docs as { slug: string; name: string; image?: { filename?: string } }[];

fs.mkdirSync(OUT_DIR, { recursive: true });
const scriptTime = fs.statSync(import.meta.filename).mtimeMs;
let written = 0;
let skipped = 0;
let noPhoto = 0;
for (const breed of breeds) {
  if (only && breed.slug !== only) continue;
  const photo = breed.image?.filename ? path.join(ROOT, 'public/media', breed.image.filename) : '';
  if (!photo || !fs.existsSync(photo)) { noPhoto++; continue; }
  const out = path.join(OUT_DIR, `${breed.slug}.jpg`);
  if (!force && fs.existsSync(out) && fs.statSync(out).mtimeMs > Math.max(scriptTime, fs.statSync(photo).mtimeMs)) { skipped++; continue; }
  const panel = await sharp(photo).resize(630, 630, { fit: 'cover' }).toBuffer();
  await sharp(cardSvg(breed.name)).composite([{ input: panel, left: 570, top: 0 }]).jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(out);
  written++;
}
console.log(`[identify-cards] ${written} written, ${skipped} up to date, ${noPhoto} without a photo`);
