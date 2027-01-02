/**
 * Draws the one-page fireworks night sheet, or the storm plan, as a PDF in A4 and US Letter.
 *
 *   npx tsx scripts/generate-fireworks-sheet.ts [--storm] [--pin | --preview]
 *
 * --preview draws the small picture of the sheet shown beside the download (storm only).
 *
 * --pin draws only public/pins/fireworks-night.jpg (1000x1500, for Pinterest), from the
 * same page, so the two cannot differ.
 *
 * Not part of prebuild: it needs headless Chromium (CHROME_BIN, and CHROME_LIBS where
 * system libraries are missing). Every line is advice from /guides/dogs-and-fireworks or
 * /guides/dogs-scared-of-thunder-by-breed, so change that page first, then this, and commit the files in public/downloads.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { lockupSvg, LOCKUP } from '../src/lib/brand-mark';

const ROOT = path.resolve(import.meta.dirname, '..');
const chrome = process.env.CHROME_BIN;
if (!chrome) throw new Error('Set CHROME_BIN to a headless Chromium binary');
const url = (p: string) => pathToFileURL(path.join(ROOT, p)).href;

const logo = (tone: 'colour' | 'white', h: number, id: string) =>
  `<svg class="logo" style="height:${h}mm" viewBox="0 0 ${LOCKUP.width} ${LOCKUP.height}">${lockupSvg(tone, id)}</svg>`;
const list = (kind: string, items: string[]) => `<ul class="${kind}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const line = (label: string) => `<div class="line"><span>${label}</span></div>`;

const STORM = process.argv.includes('--storm');

const fireworks = `<section class="page">
<header><div><h1>Fireworks night</h1><p>A plan for my dog, to print and stick on the fridge</p></div>${logo('white', 11, 'top')}</header>
<div class="who">${['My dog', 'Vet and phone', 'Night vet and phone', 'Medicine and time'].map(line).join('')}</div>
<main>
<div>
  <section class="b0"><h2>As soon as you can</h2>${list('ticks', [
    'Phone the vet if your dog has panicked before. Medicine needs a prescription.',
    'Check the collar tag and microchip details are up to date.',
    'Check fences, gates, doors and windows for ways out.',
    'Make a den where your dog already hides, with blankets and water. Never shut your dog in.',
    'Play the music or TV you will use, so it is familiar.',
  ])}</section>
  <section class="b3"><h2>Please don’t</h2>${list('dots', [
    'Take your dog to a display.',
    'Tell it off for barking, chewing or an accident.',
    'Give human medicine, or another pet’s.',
  ])}</section>
</div>
<div>
  <section class="b1"><h2>Before dark</h2>${list('ticks', [
    'Take a longer walk in daylight.',
    'Be home well before dark.',
    'Close the curtains. Lights and music on.',
    'Cut up small pieces of a favourite food.',
    'Give any prescribed medicine when the label says.',
    'Make sure your dog will not be alone.',
  ])}</section>
  <section class="b2"><h2>When it bangs</h2>${list('dots', [
    '<b>Bang first, then a treat,</b> straight away. Do it for every bang you can. A game works too.',
    'If your dog wants comfort, give it. If it wants to hide, let it.',
    'Too scared to eat? Stop offering and stay close.',
    'Toilet break: wait for a gap and go out together, on the lead.',
  ])}</section>
</div>
</main>
<section class="log"><h2>How did it go? <span>Fill this in and show your vet</span></h2>
  <div class="signs">${['Ears back', 'Panting', 'Pacing', 'Shaking', 'Barking', 'Hiding', 'Trying to escape', 'Would not eat'].map((s) => `<span>${s}</span>`).join('')}</div>
  <div class="lines">${line('What helped')}${line('Back to normal by')}</div></section>
<footer><p>From advice by the PDSA, Dogs Trust and the American Kennel Club, and a survey of 1,225 owners (Riemer, 2020). Sources at <b>pawlabs.org/guides/dogs-and-fireworks</b>. General guidance, not veterinary advice. Free to print and share.</p></footer>
</section>`;

const storm = `<section class="page">
<header><div><h1>Storm plan</h1><p>For my dog, to print and stick on the fridge</p></div>${logo('white', 11, 'top')}</header>
<div class="who">${['My dog', 'Vet and phone', 'Safe place', 'Medicine and time'].map(line).join('')}</div>
<main>
<div>
  <section class="b0"><h2>Before storm season</h2>${list('ticks', [
    'See the vet if your dog panics in storms. The medicines that help need a prescription.',
    'Choose the safe place now: a crate, cupboard or room without windows that your dog already likes.',
    'Check the collar tag and microchip details are up to date. Frightened dogs bolt.',
  ])}</section>
  <section class="b3"><h2>Please don’t</h2>${list('dots', [
    'Punish whining, chewing or an accident.',
    'Shut your dog in somewhere it does not like.',
    'Count on a storm recording or a snug vest alone.',
    'Give human medicine, or another pet’s.',
  ])}</section>
</div>
<div>
  <section class="b1"><h2>Storm on the way</h2>${list('ticks', [
    'Give any prescribed medicine when the label says.',
    'Go to the safe place before the thunder starts.',
    'Close the curtains to hide the flashes.',
    'Put music or white noise on.',
  ])}</section>
  <section class="b2"><h2>When it thunders</h2>${list('dots', [
    'Let your dog go where it feels safe.',
    '<b>If it wants comfort, give it:</b> a soothing voice and long, calm strokes.',
    'If it wants to hide, let it.',
    'If you must go out, keep your dog on the lead.',
  ])}</section>
</div>
</main>
<section class="log diary"><h2>Storm diary <span>Fill this in and show your vet</span></h2>
  <table><tr><th>Date</th><th>What my dog did</th><th>What helped</th><th>Calm again by</th></tr>${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(5)}</table></section>
<footer><p>From advice by the Merck Veterinary Manual, the American Kennel Club, the PDSA and Dogs Trust, and published storm studies. Sources at <b>pawlabs.org/guides/dogs-scared-of-thunder-by-breed</b>. General guidance, not veterinary advice. Free to print and share.</p></footer>
</section>`;

const body = STORM ? storm : fireworks;
const NAME = STORM ? 'storm-day' : 'fireworks-night';
const DOC_TITLE = STORM ? 'Storm plan: one page for a dog scared of thunder, from PawLabs' : 'Fireworks night: a one-page plan for your dog, from PawLabs';

/** Letter is 18 mm shorter than A4, so its rows sit closer together. */
const css = (w: number, h: number, tight = h < 290) => `
@font-face{font-family:Outfit;src:url(${url('public/fonts/outfit-latin.woff2')});font-weight:300 900}
@font-face{font-family:Jakarta;src:url(${url('public/fonts/plus-jakarta-sans-latin.woff2')});font-weight:200 800}
@page{size:${w}mm ${h}mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:400 ${tight ? 10.6 : 10.8}pt/1.38 Jakarta;color:#17211d}
.page{width:${w}mm;height:${h}mm;display:flex;flex-direction:column;overflow:hidden}
h1,h2{font-family:Outfit;font-weight:700}
header{background:#18503E;color:#fff;padding:${tight ? 8 : 10}mm 15mm ${tight ? 7 : 9}mm;display:flex;justify-content:space-between;align-items:flex-start}
h1{font-size:35pt;line-height:1}
header p{font-size:12.5pt;margin-top:2.5mm;color:#dcebe4}
.logo{display:block;flex:none}
.who{padding:${tight ? 2 : 4}mm 15mm 0;display:grid;grid-template-columns:1fr 1fr;gap:0 9mm}
.line{display:flex;align-items:flex-end;height:${tight ? 9.5 : 11}mm;border-bottom:.3mm solid #8fa39a;font-size:9.5pt;font-weight:600;color:#18503E;padding-bottom:1mm}
main{flex:1;min-height:0;padding:${tight ? 5 : 7}mm 15mm 0;display:grid;grid-template-columns:1fr 1fr;gap:4.5mm}
main>div{display:flex;flex-direction:column;gap:4mm}
main section:last-child{flex:1}
main section{border-radius:3.5mm;padding:${tight ? 4 : 5}mm 5.5mm}
.b0{background:#e6f1ec}.b1{background:#e4eff5}.b2{background:#fbf0d8}.b3{background:#fae6e0}
h2{font-size:15pt;color:#18503E;margin-bottom:${tight ? 2 : 3}mm}
.b3 h2{color:#8a2b14}
ul{list-style:none}
li{position:relative;margin-bottom:${tight ? 2.1 : 2.2}mm}
li:last-child{margin-bottom:0}
.ticks li{padding-left:7.5mm}
.ticks li:before{content:"";position:absolute;left:0;top:.45mm;width:4.2mm;height:4.2mm;border:.4mm solid #1F7A5A;border-radius:.9mm;background:#fff}
.dots li{padding-left:5mm}
.dots li:before{content:"";position:absolute;left:.4mm;top:2mm;width:1.8mm;height:1.8mm;border-radius:50%;background:#1F7A5A}
.b3 .dots li:before{background:#b3401f}
.log{margin:4.5mm 15mm 0;border:.4mm solid #b9d3c8;border-radius:3.5mm;padding:${tight ? 3.5 : 5}mm 5.5mm}
.log h2 span{font:400 10pt Jakarta;color:#46544e;margin-left:2mm}
.signs{display:grid;grid-template-columns:repeat(4,1fr);gap:${tight ? 1.5 : 2.5}mm 4mm}
.signs span{position:relative;padding-left:7mm;font-size:10pt}
.signs span:before{content:"";position:absolute;left:0;top:.2mm;width:4.2mm;height:4.2mm;border:.4mm solid #1F7A5A;border-radius:.9mm}
.lines{display:grid;grid-template-columns:1.6fr 1fr;gap:9mm}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th{text-align:left;font-size:9.5pt;color:#18503E;padding-bottom:1mm}
td{height:${tight ? 7.5 : 7.3}mm;border:.3mm solid #b9d3c8}
th:nth-child(1){width:15%}th:nth-child(4){width:18%}
footer{display:flex;align-items:center;gap:8mm;padding:4mm 15mm ${tight ? 7 : 9}mm;font-size:8pt;line-height:1.4;color:#46544e}
footer b{color:#18503E}
`;

/** The top of the A4 page at a readable size, running under the footer band. */
const pinCss = `${css(210, 297)}
@page{size:auto}
body{width:1000px;height:1500px;overflow:hidden}
.pin{position:relative;width:1000px;height:1500px;background:#0f3529;overflow:hidden;font-family:Outfit}
.pin>h3{position:absolute;left:64px;top:56px;font-size:86px;line-height:1;font-weight:700;color:#fff}
.pin>p{position:absolute;left:64px;top:250px;font-size:40px;color:#C2F030;font-weight:600}
.sheet{position:absolute;left:70px;top:340px;transform-origin:0 0;transform:scale(${860 / ((210 / 25.4) * 96)});box-shadow:0 6px 40px rgba(0,0,0,.45);background:#fff}
.band{position:absolute;left:0;right:0;bottom:0;height:118px;background:#18503E;display:flex;align-items:center;justify-content:space-between;padding:0 64px;color:#fff;font-size:36px;font-weight:600}
`;
const pin = `<div class="pin"><h3>${STORM ? 'Scared of thunder?' : 'Fireworks night:'}<br>${STORM ? 'A storm plan to print' : 'a plan for your dog'}</h3><p>Free one-page sheet to print. No sign-up.</p>
<div class="sheet">${body}</div><div class="band">${logo('white', 15, 'band')}<span>pawlabs.org</span></div></div>`;

const out = path.join(ROOT, 'public/downloads');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fireworks-sheet-'));

function print(name: string, style: string, content: string, flags: string[]) {
  const html = path.join(tmp, `${name}.html`);
  fs.writeFileSync(html, `<!doctype html><html lang="en"><meta charset="utf-8"><title>${DOC_TITLE}</title><style>${style}</style><body>${content}</body></html>`);
  execFileSync(chrome!, ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=4000', ...flags, pathToFileURL(html).href], {
    stdio: 'pipe',
    env: { ...process.env, ...(process.env.CHROME_LIBS ? { LD_LIBRARY_PATH: process.env.CHROME_LIBS } : {}) },
  });
}

try {
  if (process.argv.includes('--pin')) {
    const png = path.join(tmp, 'pin.png');
    print('pin', pinCss, pin, ['--window-size=1000,1500', '--hide-scrollbars', `--screenshot=${png}`]);
    const file = path.join(ROOT, `public/pins/${NAME}.jpg`);
    await sharp(png).jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(file);
    console.log(`[fireworks-sheet] ${path.basename(file)}: ${Math.round(fs.statSync(file).size / 1024)} KB`);
  } else if (process.argv.includes('--preview')) {
    const png = path.join(tmp, 'preview.png');
    print('preview', css(210, 297), body, ['--window-size=794,1123', '--force-device-scale-factor=2', '--hide-scrollbars', `--screenshot=${png}`]);
    await sharp(png).resize(480, 679, { fit: 'cover', position: 'top' }).webp({ quality: 82 }).toFile(path.join(out, `${NAME}-preview.webp`));
  } else {
    for (const [size, w, h] of [['a4', 210, 297], ['letter', 215.9, 279.4]] as const) {
      const file = path.join(out, `pawlabs-${NAME}-${size}.pdf`);
      print(size, css(w, h), body, ['--no-pdf-header-footer', `--print-to-pdf=${file}`]);
      console.log(`[fireworks-sheet] ${path.basename(file)}: ${Math.round(fs.statSync(file).size / 1024)} KB`);
    }
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
