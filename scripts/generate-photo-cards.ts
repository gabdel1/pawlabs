/**
 * Photo cards for noon picture posts: one or two dogs, a headline and a line below.
 *
 *   npx tsx scripts/generate-photo-cards.ts [--only=<part of a file name>]
 *
 * Writes docs/growth/facebook/late-*.jpg (1080x1200, fits Facebook and Instagram).
 * The words and their sources are in docs/growth/january-posts.md. CMS photos carry
 * our logo already; cut-outs get it here.
 */
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const W = 1080;
const H = 1200;
const X = 64;

interface Card { file: string; photos?: string[]; art?: string; ground?: string; title: string[]; sub: string[]; ticks?: string[]; labels?: string[]; whole?: boolean }
const CARDS: Card[] = [
  { file: 'late-19-king-charles', photos: ['cavalier-king-charles-spaniel', 'english-toy-spaniel'], labels: ['Cavalier', 'King Charles'], title: ['Two King Charles', 'names, two dogs'], sub: ['Left: the Cavalier, longer in the nose.', 'Right: the King Charles, or English Toy Spaniel.'] },
  { file: 'late-20-too-cold', photos: ['dachshund'], title: ['Is your dog too cold?'], sub: ['Look for a tucked tail, a hunched back or a lifted', 'paw. Then head home.'] },
  { file: 'late-21-teenager', art: 'age-800', ground: '#CDEFE0', title: ['One year old?', 'More like 15.'], sub: ['And at two, around 24 in human years.', 'A rule of thumb; dogs vary.'] },
  { file: 'late-22-aussie', photos: ['australian-shepherd', 'miniature-american-shepherd'], labels: ['40 to 65 lb', '20 to 40 lb'], title: ['Aussie or Mini', 'American?'], sub: ['Left: the Australian Shepherd.', 'Right: the Miniature American Shepherd.'] },
  { file: 'late-23-puppy-six', art: 'puppy-800', ground: '#CBE6EE', title: ['Has your puppy', 'met these six?'], sub: ['Calm, short meetings. The first three months count most.'], ticks: ['A hat', 'A beard', 'The vacuum cleaner', 'A doorbell', 'A shiny floor', 'A car ride'] },
  { file: 'late-24-nome', photos: ['siberian-husky'], title: ['658 miles in five', 'and a half days'], sub: ['The 1925 sled relay that took medicine to Nome, Alaska.'] },
  { file: 'late-25-boxer', photos: ['boxer'], title: ['Most Boxers shrug', 'off thunder'], sub: ['Often afraid: 11 of 151, against one in six of all dogs.', 'Salonen et al. 2020, owners’ answers, Finland.'] },
  { file: 'late-26-beagle', photos: ['beagle'], title: ['Has a Beagle ever', 'won Westminster?'], sub: ['Twice: 2008 and 2015. The next show is on 1 and 2 February.'] },
  { file: 'late-27-husky', whole: true, photos: ['siberian-husky', 'alaskan-malamute'], labels: ['Husky', 'Malamute'], title: ['Husky or', 'Malamute?'], sub: ['Look at the eyes. Blue means Husky.', 'Brown? Then check the size.'] },
  { file: 'late-28-norwich', whole: true, photos: ['norfolk-terrier', 'norwich-terrier'], labels: ['Norfolk', 'Norwich'], title: ['Norfolk or', 'Norwich?'], sub: ['Look at the ears.', 'Folded: Norfolk. Standing up: Norwich.'] },
  { file: 'late-29-puli', whole: true, photos: ['komondor', 'puli'], labels: ['80 lb or more', '25 to 35 lb'], title: ['Two dogs in', 'dreadlocks'], sub: ['Left: the Komondor, always white.', 'Right: the Puli, often black.'] },
  { file: 'late-30-sheltie', whole: true, photos: ['collie', 'shetland-sheepdog'], labels: ['50 to 75 lb', '15 to 25 lb'], title: ['Collie or', 'Sheltie?'], sub: ['In a photo, it is hard to tell.', 'Side by side, one is far smaller.'] },
  { file: 'late-31-setter', whole: true, photos: ['irish-setter', 'irish-red-and-white-setter'], labels: ['Irish Setter', 'Red and White'], title: ['Two Irish setters,', 'two breeds'], sub: ['Left: red all over.', 'Right: white, with red patches.'] },
  { file: 'feb-01-wire-fox', photos: ['wire-fox-terrier'], title: ['Nobody has won more', 'than this one'], sub: ['Wire Fox Terriers have won Westminster 15 times.', 'This year’s show is on today and tomorrow.'] },
  { file: 'feb-02-vizsla', whole: true, photos: ['vizsla', 'wirehaired-vizsla'], labels: ['Vizsla', 'Wirehaired'], title: ['One has', 'a beard'], sub: ['They are two separate breeds.', 'The face gives it away.'] },
];

const line = (x: number, y: number, s: string, size: number, weight: number, fill: string) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${xml(s)}</text>`;

/** Breeds whose current photo has another file name. */
const PHOTOS: Record<string, string> = { 'wire-fox-terrier': 'wire-fox-terrier-photo-2.jpg' };

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
for (const c of CARDS.filter((x) => !only || x.file.includes(only))) {
  // A pair is shown nearly whole, so that the logo in each photo's top right corner stays whole too.
  const pair = c.photos?.length === 2;
  // `whole` shows the full square photos, for dogs whose nose reaches the edge.
  const PHOTO = c.whole ? 536 : pair ? 600 : 800;
  const layers: import('sharp').OverlayOptions[] = [];
  const dark = '#0F3529';
  let svg = '';
  if (c.photos) {
    const w = Math.round((W - (c.photos.length - 1) * 8) / c.photos.length);
    for (const [i, slug] of c.photos.entries()) {
      const img = sharp(path.join(ROOT, 'public/media', PHOTOS[slug] ?? `${slug}-photo.jpg`)).resize({ height: c.photos.length > 1 ? PHOTO : undefined, width: c.photos.length > 1 ? undefined : W });
      const buf = await img.toBuffer({ resolveWithObject: true });
      const left = pair ? buf.info.width - w : 0;
      layers.push({ input: await sharp(buf.data).extract({ left, top: 0, width: w, height: PHOTO }).toBuffer(), left: i * (w + 8), top: 0 });
    }
  }
  const top = c.photos ? PHOTO + (pair ? 130 : 84) : 130;
  const size = pair ? 84 : c.title.length > 1 ? 66 : 76;
  const step = pair ? 90 : 72;
  const ink = c.photos ? '#FFFFFF' : '#17211D';
  c.title.forEach((t, i) => { svg += line(X, top + i * step, t, size, 800, ink); });
  const subTop = top + (c.title.length - 1) * step + (pair ? 78 : 62);
  c.sub.forEach((t, i) => { svg += line(X, subTop + i * (pair ? 52 : 42), t, pair ? 40 : 33, 500, c.photos ? '#DCEBE4' : '#3E4C46'); });
  c.ticks?.forEach((t, i) => {
    const y = subTop + 130 + i * 104;
    svg += `<rect x="${X}" y="${y - 44}" width="56" height="56" rx="12" fill="#fff" stroke="#1F7A5C" stroke-width="5"/>` + line(X + 82, y, t, 42, 700, '#17211D');
  });
  if (c.art) {
    const box = c.ticks ? { w: 460, h: 830 } : { w: 820, h: 740 };
    const art = await sharp(path.join(ROOT, 'public/art', `${c.art}.webp`)).resize({ width: box.w, height: box.h, fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
    layers.push({ input: art.data, left: c.ticks ? W - art.info.width - 50 : Math.round((W - art.info.width) / 2), top: H - 100 - art.info.height });
  }
  const over = (c.labels ?? []).map((l, i) => {
    const x = i * (W / 2 + 4) + 32;
    return `<rect x="${x}" y="${PHOTO - 92}" width="${l.length * 18 + 52}" height="62" rx="31" fill="#fff"/>` + line(x + 24, PHOTO - 49, l, 36, 700, '#17211D');
  }).join('');
  const foot = c.photos ? line(X, H - 40, 'pawlabs.org', 30, 700, '#C2F030') : line(X, H - 44, 'pawlabs.org', 32, 700, '#1F7A5C') + watermark(W - X, H - 36, 58);
  const base = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${c.photos ? dark : c.ground}"/><g font-family="Outfit">${svg}${foot}</g></svg>`;
  layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g font-family="Outfit">${over}</g></svg>`), left: 0, top: 0 });
  await sharp(Buffer.from(base)).composite(layers).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(path.join(ROOT, 'docs/growth/facebook', `${c.file}.jpg`));
  console.log(c.file);
}
