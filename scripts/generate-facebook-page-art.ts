/**
 * Profile picture and cover for the PawLabs Facebook page, and the banner for YouTube.
 *
 *   npx tsx scripts/generate-facebook-page-art.ts
 *
 * Writes docs/growth/facebook/page-profile.png and page-cover.png, and
 * docs/growth/video/youtube-banner.png. Committed,
 * because they are uploaded by hand; nothing on the site uses them.
 *
 * Facebook crops the profile picture to a circle, so the dog sits well
 * inside it. Phones trim the sides of the cover, so everything that matters is
 * in the middle 1,100 pixels.
 */
import path from 'node:path';
import { BRAND, markSvg } from '../src/lib/brand-mark';
import { sharp, svg, watermark } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs/growth/facebook');
const dogs = path.join(ROOT, 'public/art/lineup-1600.webp');
const K = 440 / 84;
await sharp(
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="${BRAND.green}"/><g transform="translate(${400 - 57.5 * K} ${400 - 50 * K}) scale(${K})">${markSvg('white')}</g></svg>`,
  ),
)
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
    <text x="300" y="414" font-size="32" fill="#DEFAF0">pawlabs.org</text>
    ${watermark(300, 520, 62, 'white', true)}`),
)
  .composite([{ input: group.data, left: 755, top: H - group.info.height }])
  .png()
  .toFile(path.join(OUT, 'page-cover.png'));

// YouTube's banner. Only the middle 1235 x 338 shows on a phone, a strip 423 tall on a computer, and
// the whole picture on a television, so the dogs stand on a darker floor that runs to the bottom.
const row = await sharp(dogs).trim().resize({ width: 590 }).toBuffer({ resolveWithObject: true });
const FLOOR = 884;
await sharp(
  svg(2560, 1440, `<rect y="${FLOOR - 14}" width="2560" height="${1440 - FLOOR + 14}" fill="#0F3327"/>`
    + '<text x="676" y="634" font-size="62" font-weight="800" fill="#FFFFFF">Every dog breed,</text>'
    + '<text x="676" y="702" font-size="62" font-weight="800" fill="#FFFFFF">scored the same way</text>'
    + '<text x="676" y="756" font-size="33" font-weight="600" fill="#C6F135">Breed puzzles and dog tips</text>'
    + watermark(676, 850, 60, 'white', true)),
)
  .composite([{ input: row.data, left: 1890 - row.info.width, top: FLOOR - row.info.height }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(OUT, '../video/youtube-banner.png'));
console.log('[social] profile, cover and YouTube banner written');
