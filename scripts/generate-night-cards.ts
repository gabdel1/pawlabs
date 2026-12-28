/**
 * "How was your dog's night?" cards for New Year's Day: a 1 to 5 scale owners can
 * answer with one number. One per breed group, and one for the PawLabs page.
 *
 *   npx tsx scripts/generate-night-cards.ts
 *
 * Writes docs/growth/facebook/night-*.png. Texts and dates: docs/growth/facebook-posts.md.
 */
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const DIR = path.resolve(import.meta.dirname, '../docs/growth/facebook');
const W = 1080;
const H = 1350;
const GREEN = '#18503E';
const LIME = '#C6F135';

const text = (x: number, y: number, s: string, size: number, weight: number, fill: string, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${xml(s)}</text>`;

const SCALE = ['Slept through it', 'Looked up, then dozed off', 'Stayed close to me', 'Barked or paced', 'Hid or shook'];

async function card(name: string, dog: string) {
  const body =
    text(70, 150, 'How was your', 74, 800, '#FFFFFF') +
    text(70, 238, `${dog}’s night?`, 74, 800, LIME) +
    SCALE.map((s, i) => {
      const y = 370 + i * 152;
      return `<rect x="70" y="${y - 62}" width="${W - 140}" height="124" rx="24" fill="#246B54"/>` +
        `<circle cx="146" cy="${y}" r="44" fill="${LIME}"/>` + text(146, y + 18, String(i + 1), 52, 800, GREEN, 'middle') +
        text(220, y + 18, s, 52, 700, '#FFFFFF');
    }).join('') +
    text(70, 1118, 'A five? Ask your vet now, well before the next fireworks.', 34, 500, '#FFFFFF') +
    watermark(W - 70, H - 60, 64, 'white') + text(70, H - 74, 'pawlabs.org', 32, 700, '#FFFFFF');
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${GREEN}"/><g font-family="Outfit">${body}</g></svg>`))
    .png({ palette: true })
    .toFile(path.join(DIR, `night-${name}.png`));
}

const CARDS = { dog: 'dog', corgi: 'Corgi', 'jack-russell': 'Jack Russell', 'border-terrier': 'Border Terrier', cairn: 'Cairn', collie: 'Collie', labrador: 'Lab' };
for (const [name, dog] of Object.entries(CARDS)) await card(name, dog);
console.log(`[night-cards] ${Object.keys(CARDS).length} written`);
