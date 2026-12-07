#!/usr/bin/env tsx
/**
 * Turn the site's studio cut-outs into the WebP files the pages use.
 *
 *   npx tsx scripts/build-site-art.ts --from=/var/backups/pawlabs/site-art
 *
 * The masters are 2048 px transparent PNGs of several megabytes each, kept
 * outside the repository. This trims the empty margin (so a dog's paws sit on
 * the bottom edge of its file and CSS can stand it on a line), writes each one
 * at the widths below to public/art, and records the sizes in
 * src/lib/site-art.json, which the Art component reads for width and height.
 *
 * Output is committed, unlike CMS photo variants: these files are part of the
 * design and change only when someone runs this.
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public', 'art');
const MANIFEST = path.join(ROOT, 'src', 'lib', 'site-art.json');
const from = process.argv.find((a) => a.startsWith('--from='))?.slice(7);

if (!from || !fs.existsSync(from)) {
  console.error('Usage: npx tsx scripts/build-site-art.ts --from=<directory of master PNGs>');
  process.exit(1);
}

const HAZE = 28;
const SOLID = 240;
const WIDTHS = [240, 360, 480, 800];
/** Pieces shown across the page rather than in a card. */
const WIDE: Record<string, number[]> = { lineup: [640, 1024, 1280, 1600] };

const manifest: Record<string, { width: number; height: number; widths: number[] }> = {};
fs.mkdirSync(OUT, { recursive: true });

for (const file of fs.readdirSync(from).filter((f) => f.endsWith('.png')).sort()) {
  const name = path.basename(file, '.png');
  const { data, info } = await sharp(path.join(from, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  // The generator leaves a faint haze where the picture should be empty and
  // stops just short of opaque where it should be solid. Stretch the alpha so
  // empty is empty and a dog is not slightly see-through on a dark panel.
  let top = info.height, left = info.width, right = -1, bottom = -1;
  for (let i = 3; i < data.length; i += 4) {
    const a = Math.max(0, Math.min(255, Math.round(((data[i] - HAZE) / (SOLID - HAZE)) * 255)));
    data[i] = a;
    if (a < 24) continue;
    const pixel = (i - 3) / 4;
    const x = pixel % info.width;
    const y = (pixel - x) / info.width;
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
  }
  if (right < 0) throw new Error(`${file} is completely transparent`);
  const box = { left, top, width: right - left + 1, height: bottom - top + 1 };
  const opaque = box.width === info.width && box.height === info.height;
  if (opaque) console.warn(`  ${name}: nothing to trim; is the background really transparent?`);

  const widths = [...new Set((WIDE[name] ?? WIDTHS).map((w) => Math.min(w, box.width)))];
  const trimmed = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract(box)
    .png()
    .toBuffer();
  const sizes: string[] = [];
  for (const w of widths) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    const r = await sharp(trimmed).resize({ width: w }).webp({ quality: 74, alphaQuality: 85, effort: 6 }).toFile(out);
    sizes.push(`${w}px ${(r.size / 1024).toFixed(0)} KB`);
  }
  manifest[name] = { width: box.width, height: box.height, widths };
  console.log(`  ${name.padEnd(18)} ${box.width}x${box.height}  ${sizes.join(', ')}`);
}

fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`[site-art] ${Object.keys(manifest).length} pieces -> public/art`);
