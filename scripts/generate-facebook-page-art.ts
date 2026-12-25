/**
 * Profile picture and cover for the PawLabs Facebook page.
 *
 *   npx tsx scripts/generate-facebook-page-art.ts
 *
 * Writes docs/growth/facebook/page-profile.png and page-cover.png. Committed,
 * because they are uploaded by hand; nothing on the site uses them.
 *
 * Facebook crops the profile picture to a circle, so the shield sits well
 * inside it. Phones trim the sides of the cover, so everything that matters is
 * in the middle 1,100 pixels.
 */
import path from 'node:path';
import { sharp, svg } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs/growth/facebook');
const dogs = path.join(ROOT, 'public/art/lineup-1600.webp');
const icon = path.join(ROOT, 'public/android-chrome-512x512.png');
const { data } = await sharp(icon).extract({ left: 0, top: 0, width: 1, height: 1 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
await sharp({ create: { width: 800, height: 800, channels: 3, background: { r: data[0], g: data[1], b: data[2] } } })
  .composite([{ input: icon, left: 144, top: 144 }])
  .png()
  .toFile(path.join(OUT, 'page-profile.png'));

const W = 1640;
const H = 624;
const group = await sharp(dogs).trim().resize({ width: 600 }).toBuffer({ resolveWithObject: true });
await sharp(
  svg(W, H, `
    <text x="300" y="210" font-size="68" font-weight="800" fill="#FFFFFF">Every dog</text>
    <text x="300" y="284" font-size="68" font-weight="800" fill="#FFFFFF">breed, scored</text>
    <text x="300" y="358" font-size="68" font-weight="800" fill="#FFFFFF">the same way</text>
    <text x="300" y="424" font-size="32" fill="#DEFAF0">pawlabs.org</text>`),
)
  .composite([{ input: group.data, left: 755, top: H - group.info.height }])
  .png()
  .toFile(path.join(OUT, 'page-cover.png'));
console.log('[facebook-page] profile and cover written');
