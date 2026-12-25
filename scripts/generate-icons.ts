/**
 * Browser, phone and search icons from the logo.
 *
 *   npx tsx scripts/generate-icons.ts
 *
 * Run by hand after changing src/lib/brand-mark.ts; the results are committed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { BRAND, markSvg } from '../src/lib/brand-mark';
import { sharp } from './lib/card';

const PUBLIC = path.resolve(import.meta.dirname, '../public');

/** White dog on green. `fill` is how much of the square the dog takes up. */
const icon = (size: number, fill: number, radius = 0) => {
  const s = (size * fill) / 84;
  return sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * radius}" fill="${BRAND.green}"/>` +
        `<g transform="translate(${size / 2 - 57.5 * s} ${size / 2 - 50 * s}) scale(${s})">${markSvg('white')}</g></svg>`,
    ),
  )
    .png()
    .toBuffer();
};
const write = (name: string, data: Buffer) => fs.writeFileSync(path.join(PUBLIC, name), data);

const small = new Map<number, Buffer>();
for (const n of [16, 32, 48]) small.set(n, await icon(n, 0.76, 0.2));
write('favicon-16x16.png', small.get(16)!);
write('favicon-32x32.png', small.get(32)!);
// Phones crop these into their own shape, so they are full squares with more room.
write('apple-touch-icon.png', await icon(180, 0.6));
write('android-chrome-192x192.png', await icon(192, 0.6));
write('android-chrome-512x512.png', await icon(512, 0.6));
write('favicon.png', await icon(576, 0.6));

// An .ico file is a short index followed by the PNGs.
const pngs = [...small];
const head = Buffer.alloc(6 + 16 * pngs.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(pngs.length, 4);
let offset = head.length;
pngs.forEach(([size, data], i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(size, at);
  head.writeUInt8(size, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(data.length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += data.length;
});
write('favicon.ico', Buffer.concat([head, ...pngs.map(([, d]) => d)]));
console.log('[icons] 7 written');
