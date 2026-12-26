/**
 * Pictures for the PawLabs page's own Facebook posts (docs/growth/facebook-plan.md).
 *
 *   npx tsx scripts/generate-facebook-post-cards.ts
 *
 * Writes docs/growth/facebook/plan-*.png. Committed, because they are attached
 * by hand; nothing on the site uses them. Sources are on each card, and every
 * figure is also on the page of the site named in the plan.
 */
import fs from 'node:fs';
import path from 'node:path';
import { sharp, watermark, xml } from './lib/card';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'docs/growth/facebook');
const S = 1080;
const H = 1200;
const X = 80;
const W = S - 2 * X;
const INK = '#17211D';
const MUTED = '#5B6B64';
const GREEN = '#1F7A5C';
const GREY = '#8A9892';
const TRACK = '#E8ECEA';

type Opts = { size?: number; weight?: number; fill?: string; anchor?: string };
const text = (x: number, y: number, s: string, { size = 32, weight = 400, fill = INK, anchor = 'start' }: Opts = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${xml(s)}</text>`;
const lines = (x: number, y: number, step: number, all: string[], o?: Opts) => all.map((l, i) => text(x, y + i * step, l, o)).join('');
const title = (all: string[], sub = '') => lines(X, 142, 68, all, { size: 60, weight: 800 }) + (sub ? text(X, 142 + all.length * 68 - 12, sub, { size: 30, fill: MUTED }) : '');
const foot = (all: string[]) =>
  `<line x1="${X}" x2="${X + W}" y1="${1000 - all.length * 36}" y2="${1000 - all.length * 36}" stroke="#D5DCD9" stroke-width="2"/>` +
  lines(X, 1048 - all.length * 36, 36, all, { size: 26, fill: MUTED }) +
  watermark(X + W, H - 62, 58) +
  text(X, H - 74, 'pawlabs.org', { size: 30, weight: 700, fill: GREEN });
const card = async (name: string, body: string, bg = '#FFFFFF', layers: import('sharp').OverlayOptions[] = []) =>
  sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${H}"><rect width="${S}" height="${H}" fill="${bg}"/><g font-family="Outfit">${body}</g></svg>`))
    .composite(layers)
    .png({ palette: layers.length === 0 })
    .toFile(path.join(OUT, `plan-${name}.png`));

// 29 Dec: what owners said helped
const helped: [string, number, string][] = [
  ['Treat or play after each bang', 70, 'over 70%'],
  ['Prescription medicine from a vet', 69, '69%'],
  ['Relaxation training', 69, '69%'],
  ['Training with noise recordings', 55, '55%'],
  ['Pressure vests', 44, '44%'],
  ['Pheromones, herbs, supplements', 35, '27 to 35%'],
];
await card('1-what-helped',
  title(['What helped with', 'fireworks?'], 'Of the owners who tried it, how many said it helped') +
    helped.map(([l, p, v], i) => {
      const y = 330 + i * 98;
      return text(X, y, l, { size: 32, weight: 600 }) + text(X + W, y, v, { size: 34, weight: 800, anchor: 'end' }) +
        `<rect x="${X}" y="${y + 16}" width="${W}" height="26" rx="5" fill="${TRACK}"/><rect x="${X}" y="${y + 16}" width="${(W * p) / 100}" height="26" rx="5" fill="${i === 5 ? GREY : GREEN}"/>`;
    }).join('') +
    foot(['1,225 owners asked. Their opinions, not a controlled trial.', 'Riemer 2020, Journal of Veterinary Behavior.']));

// 30 Dec: the quiet signs
await card('2-quiet-signs',
  title(['A quiet dog is not', 'always a calm dog'], 'What changed most in videos of dogs on New Year’s Eve') +
    [['1', 'Ears pulled back'], ['2', 'Moving around more'], ['3', 'Panting']].map(([n, l], i) => {
      const y = 420 + i * 140;
      return `<circle cx="${X + 44}" cy="${y - 16}" r="44" fill="${GREEN}"/>` + text(X + 44, y, n, { size: 46, weight: 800, fill: '#FFFFFF', anchor: 'middle' }) + text(X + 124, y + 2, l, { size: 52, weight: 700 });
    }).join('') +
    text(X, 860, 'Most of the dogs did not hide, bark or whine.', { size: 34, weight: 600, fill: GREEN }) +
    foot(['Same dogs filmed on a quiet evening for comparison.', 'Gähwiler et al. 2020, Scientific Reports.']));

// 31 Dec: tonight's list
await card('3-tonight',
  title(['Fireworks tonight?'], 'Six things to do for your dog') +
    ['Long walk in daylight, home before dark', 'Doors, windows and gates shut', 'Curtains closed, lights and music on', 'A place to hide, never shut in', 'A treat straight after every bang', 'On the lead for toilet breaks'].map((l, i) => {
      const y = 330 + i * 96;
      return `<rect x="${X}" y="${y - 42}" width="52" height="52" rx="10" fill="none" stroke="${GREEN}" stroke-width="5"/><path d="M${X + 13} ${y - 15} l10 11 l18 -22" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + text(X + 80, y, l, { size: 40, weight: 600 });
    }).join('') +
    foot(['Advice from the PDSA, Dogs Trust and the American Kennel Club.', 'If your dog panics, phone your vet.']));

// 5 Jan: poodle crosses in Zurich
const city = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/city-dogs.json'), 'utf8'));
const v: number[] = city.zurich.poodleCrosses;
const px = (i: number) => X + 50 + (i * (W - 130)) / (v.length - 1);
const py = (n: number) => 840 - (n / 600) * 480;
await card('4-zurich-doodles',
  title(['Poodle crosses took', 'off in Zurich'], 'Registered in the city at the end of each year') +
    [0, 200, 400, 600].map((n) => `<line x1="${X + 50}" x2="${X + W}" y1="${py(n)}" y2="${py(n)}" stroke="${n ? '#E3E9E6' : GREY}" stroke-width="2"/>` + text(X + 38, py(n) + 9, String(n), { size: 26, fill: MUTED, anchor: 'end' })).join('') +
    `<polyline points="${v.map((n, i) => `${px(i)},${py(n)}`).join(' ')}" fill="none" stroke="${GREEN}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` +
    [0, v.length - 1].map((i) => `<circle cx="${px(i)}" cy="${py(v[i])}" r="11" fill="${GREEN}"/>` + text(px(i), py(v[i]) - 28, String(v[i]), { size: 48, weight: 800, anchor: 'middle' }) + text(px(i), 884, String(city.years[i]), { size: 28, fill: MUTED, anchor: 'middle' })).join('') +
    foot(['Part of the rise may be better record keeping.', 'City of Zurich dog register (open data). Counted by PawLabs.']));

// 7 Jan: a seven-year-old dog
await card('5-dog-age',
  title(['Your dog is seven.', 'How old is that?'], 'In human years, by adult size') +
    ([['Small', 'up to 20 lb (9 kg)', 44], ['Medium', '21 to 50 lb (23 kg)', 49], ['Large', '51 to 100 lb (45 kg)', 52], ['Giant', 'over 100 lb', 59]] as [string, string, number][]).map(([n, w, a], i) => {
      const y = 400 + i * 134;
      return text(X, y, n, { size: 50, weight: 700 }) + text(X, y + 38, w, { size: 27, fill: MUTED }) + text(X + W, y + 18, String(a), { size: 86, weight: 800, fill: GREEN, anchor: 'end' }) +
        (i < 3 ? `<line x1="${X}" x2="${X + W}" y1="${y + 66}" y2="${y + 66}" stroke="${TRACK}" stroke-width="2"/>` : '');
    }).join('') +
    foot(['A rule of thumb, rounded; dogs vary. American Veterinary Medical', 'Association guideline and PetMD rates.']));

// 11 Jan: hypoallergenic
await card('6-hypoallergenic',
  title(['No dog breed is', 'hypoallergenic']) +
    lines(X, 330, 52, ['Utrecht University tested 196 dogs of breeds', 'sold as “hypoallergenic” and 160 other dogs.'], { size: 38 }) +
    text(X, 510, 'Dog allergen in their coats:', { size: 38, weight: 600 }) +
    `<rect x="${X}" y="550" width="${W}" height="150" rx="16" fill="${GREEN}"/>` +
    text(S / 2, 645, 'more, not less', { size: 72, weight: 800, fill: '#FFFFFF', anchor: 'middle' }) +
    lines(X, 780, 50, ['The air in their homes was no different.', 'Single dogs varied more than breeds did.'], { size: 38 }) +
    foot(['Labradoodles, Poodles, Spanish Water Dogs and Airedales.', '2012 study from Utrecht University.']));

// 4 Jan: the No. 1 breed the year you were born
const popular = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/breed-popularity.json'), 'utf8'));
const reigns: { breed: string; from: number; to: number }[] = [];
for (const y of popular.years) {
  const last = reigns[reigns.length - 1];
  if (last?.breed === y.top[0].breed) last.to = y.year;
  else reigns.push({ breed: y.top[0].breed, from: y.year, to: y.year });
}
if (reigns.length !== 4) throw new Error(`The card has room for 4 breeds, not ${reigns.length}`);
await card('7-born-year',
  title(['America’s No. 1 dog the', 'year you were born'], 'Most dogs registered with the American Kennel Club') +
    reigns.map((r, i) => {
      const y = 400 + i * 134;
      return text(X, y + 10, r.breed, { size: 50, weight: 700 }) + text(X + W, y + 12, `${r.from}–${r.to}`, { size: 56, weight: 800, fill: GREEN, anchor: 'end' }) +
        (i < 3 ? `<line x1="${X}" x2="${X + W}" y1="${y + 66}" y2="${y + 66}" stroke="${TRACK}" stroke-width="2"/>` : '');
    }).join('') +
    foot(['Pedigree dogs only. Every year’s top ten is in the guides on our site.', 'American Kennel Club; Ghirlanda et al. 2013 (figshare).']));
console.log('[facebook-post-cards] 7 written');

// 8 and 10 Jan: guess the breed, then the answer. A real dog: "Hunden Texas.jpg" by
// Uncle trush, 2010, released to the public domain on Wikimedia Commons.
const photo = await sharp(path.join(OUT, 'guess-toller-photo.jpg')).extract({ left: 0, top: 470, width: 1536, height: 1422 }).resize(S, 1000).toBuffer();
const guess = (name: string, big: string, small: string) =>
  sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${H}"><rect width="${S}" height="${H}" fill="#FFFFFF"/><g font-family="Outfit">${
    text(60, 1090, big, { size: 58, weight: 800 }) + text(60, 1144, small, { size: 30, fill: MUTED }) + watermark(S - 60, 1146, 58)
  }</g></svg>`))
    .composite([{ input: photo, left: 0, top: 0 }])
    .jpeg({ quality: 88 })
    .toFile(path.join(OUT, `plan-${name}.jpg`));
await guess('8-guess-breed', 'Which breed is this?', 'Not a Golden Retriever. Answer on Sunday.');
await guess('9-guess-answer', 'It’s a Toller', 'Nova Scotia Duck Tolling Retriever');
