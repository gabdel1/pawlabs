/**
 * Helpers for drawing share cards with sharp: the Outfit font, escaping and
 * fitting a breed name. Import sharp from here, not directly, because the font
 * path has to be set before sharp loads.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LOCKUP, lockupSvg, type LogoTone } from '../../src/lib/brand-mark';

const ROOT = path.resolve(import.meta.dirname, '../..');

// librsvg finds fonts through fontconfig: point it at the vendored Outfit
// before sharp loads, as generate-share-cards.ts does.
const confDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pawlabs-fonts-'));
fs.writeFileSync(
  path.join(confDir, 'fonts.conf'),
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${path.join(ROOT, 'scripts/assets')}</dir><dir>/usr/share/fonts</dir><cachedir>${confDir}/cache</cachedir></fontconfig>`,
);
process.on('exit', () => fs.rmSync(confDir, { recursive: true, force: true }));
process.env.FONTCONFIG_FILE = path.join(confDir, 'fonts.conf');
export const { default: sharp } = await import('sharp');

export const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Break a name into lines that fit, shrinking the type if two are not enough. */
export function fitName(name: string, size: number, maxWidth: number): { lines: string[]; size: number } {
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

export const nameText = (n: { lines: string[]; size: number }, x: number, y: number) =>
  n.lines.map((l, i) => `<text x="${x}" y="${y + i * n.size * 1.05}" font-size="${n.size}" font-weight="800" fill="#FFFFFF">${xml(l)}</text>`).join('');

export const svg = (w: number, h: number, body: string) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#18503E"/><g font-family="Outfit">${body}</g></svg>`);

/** The logo as a watermark, `height` pixels tall. (x, y) is its bottom right corner, or bottom left with `left`. */
export function watermark(x: number, y: number, height: number, tone: LogoTone = 'colour', left = false): string {
  const k = height / LOCKUP.height;
  return `<g transform="translate(${left ? x : x - LOCKUP.width * k} ${y - height}) scale(${k})">${lockupSvg(tone)}</g>`;
}
