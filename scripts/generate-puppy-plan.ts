/**
 * Draws the first-year puppy plan as a PDF, in A4 and US Letter.
 *
 *   npx tsx scripts/generate-puppy-plan.ts
 *
 * Not part of prebuild: it needs headless Chromium, so run it after changing
 * src/lib/puppy-plan.ts and commit the files in public/downloads. Set CHROME_BIN to
 * the browser and, where system libraries are missing, CHROME_LIBS to stand-ins.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { lockupSvg, LOCKUP } from '../src/lib/brand-mark';
import { EMERGENCY_CONTACTS } from '../src/lib/tools/toxicity';
import { DOWNLOADS, FIRST_WEEK, NEVER_FEED, NEW_THINGS, SOURCES, STAGES, TOILET_TIMES, VET_QUESTIONS } from '../src/lib/puppy-plan';

const ROOT = path.resolve(import.meta.dirname, '..');
const chrome = process.env.CHROME_BIN;
if (!chrome) throw new Error('Set CHROME_BIN to a headless Chromium binary');
const url = (p: string) => pathToFileURL(path.join(ROOT, p)).href;

const logo = (tone: 'colour' | 'white', h: number, id: string) =>
  `<svg class="logo" style="height:${h}mm" viewBox="0 0 ${LOCKUP.width} ${LOCKUP.height}">${lockupSvg(tone, id)}</svg>`;
const ticks = (items: string[]) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const line = (label: string) => `<div class="line"><span>${label}</span></div>`;
const rows = (n: number, cols: number) => `<tr>${'<td></td>'.repeat(cols)}</tr>`.repeat(n);
const table = (heads: string[], widths: number[], n: number) =>
  `<table><colgroup>${widths.map((w) => `<col style="width:${w}%">`).join('')}</colgroup><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows(n, heads.length)}</tbody></table>`;

let n = 0;
const page = (title: string, intro: string, body: string) => {
  n += 1;
  return `<section class="page"><header><h2>${title}</h2><p>${intro}</p></header><main>${body}</main><footer><span>General guidance, not veterinary advice. Your vet’s plan comes first.</span><span class="site">pawlabs.org</span>${logo('colour', 6, `f${n}`)}</footer></section>`;
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const body = [
  `<section class="page cover"><div class="top">${logo('white', 11, 'cover')}<h1>My puppy’s<br>first year</h1><p>A plan to print, fill in and keep on the fridge</p></div>
   <div class="art"><img src="${url('public/art/puppy-480.webp')}"></div>
   <div class="details">${['Name', 'Breed', 'Born', 'Came home', 'Microchip', 'Vet and phone', 'Night or weekend vet'].map(line).join('')}</div></section>`,

  page('The year at a glance', 'Four stages, with what to feed, what to ask the vet and what to practise.',
    STAGES.map((s, i) => `<article class="stage s${i}"><div class="age"><b>${s.age}</b><i>${s.title}</i><strong>${s.meals}</strong><small>${s.food}</small></div><div><h3>With the vet</h3>${ticks(s.vet)}</div><div><h3>At home</h3>${ticks(s.learn)}</div></article>`).join('')),

  page('The first week', 'Small jobs that make the rest of the year easier.',
    `<div class="split"><div><h3>To do</h3>${ticks(FIRST_WEEK)}</div><div><h3>Go outside</h3><ul class="dots">${TOILET_TIMES.map((t) => `<li>${t}</li>`).join('')}</ul>
     <p class="note"><b>How long can a puppy wait?</b> Roughly as many hours as its age in months. A three-month-old may manage about three hours. Some need to go more often.</p></div></div>
     <h3>Questions for the first vet visit</h3><div class="qs">${VET_QUESTIONS.map((q) => `<div class="q"><b>${q}</b></div>`).join('')}</div>`),

  page('New things to meet', 'The first three months matter most, so start now and carry on all year. Tick each one when your puppy stayed relaxed.',
    `<div class="groups">${NEW_THINGS.map((g) => `<div class="group"><h3>${g.group}</h3>${ticks(g.items)}</div>`).join('')}</div>
     <p class="note"><b>Go at your puppy’s pace.</b> If it freezes, hides or pulls away, move further off and try again another day. Until its vaccines are finished, avoid dog parks and dogs you do not know. Carrying your puppy still counts.</p>`),

  page('Health record', 'Bring this page to every visit.',
    `<h3>Vaccines</h3>${table(['Date', 'Age', 'Vaccine', 'Vet', 'Next one due'], [16, 12, 32, 20, 20], 7)}
     <h3>Worms, fleas and ticks</h3>${table(['Date', 'Check or treatment', 'Result', 'Next one due'], [16, 40, 24, 20], 6)}
     <h3>Weight</h3><div class="split even">${table(['Date', 'Age', 'Weight'], [38, 28, 34], 8)}${table(['Date', 'Age', 'Weight'], [38, 28, 34], 8)}</div>
     <p class="small">Curious how big your puppy will be? Put its age and weight into pawlabs.org/tools/puppy-weight-calculator</p>`),

  page('For the fridge', 'Print a fresh copy of this page each week.',
    `<h3>This week</h3><table class="week"><thead><tr><th></th>${DAYS.map((d) => `<th>${d}</th>`).join('')}</tr></thead><tbody>${['Meals given', 'Toilet trips', 'Accidents', 'Training, a few minutes', 'Something new', 'Teeth brushed'].map((r) => `<tr><th>${r}</th>${'<td></td>'.repeat(7)}</tr>`).join('')}</tbody></table>
     <div class="split"><div class="never"><h3>Never feed</h3><ul class="dots">${NEVER_FEED.map((f) => `<li>${f}</li>`).join('')}</ul></div>
     <div class="call"><h3>Ate something bad? Call now</h3>${line('My vet')}${EMERGENCY_CONTACTS.map((c) => `<p><b>${c.phone}</b> ${c.name}, ${c.region}</p>`).join('')}<p class="small">Poison lines may charge a fee. Do not make your dog sick unless a vet tells you to.</p></div></div>
     <div class="notes"><h3>To ask the vet next time</h3></div>
     <p class="small sources"><b>Sources:</b> ${SOURCES.map((s) => `${s.name}, ${s.label}`).join('; ')}. Links at pawlabs.org/guides/puppy-first-year-plan. Free to print and share. © PawLabs 2026.</p>`),
].join('');

/** Letter is 18 mm shorter than A4, so its rows sit closer together. */
const css = (w: number, h: number, tight = h < 290) => `
@font-face{font-family:Outfit;src:url(${url('public/fonts/outfit-latin.woff2')});font-weight:300 900}
@font-face{font-family:Jakarta;src:url(${url('public/fonts/plus-jakarta-sans-latin.woff2')});font-weight:200 800}
@page{size:${w}mm ${h}mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:400 10.5pt/1.42 Jakarta;color:#17211d}
.page{width:${w}mm;height:${h}mm;padding:14mm 15mm 11mm;display:flex;flex-direction:column;overflow:hidden;break-after:page}
.page:last-child{break-after:auto}
h1,h2,h3,.age b,.age strong,th{font-family:Outfit}
header h2{font-size:27pt;line-height:1.05;font-weight:700;color:#18503E}
header p{font-size:11.5pt;color:#46544e;margin-top:2mm;max-width:150mm}
main{flex:1;display:flex;flex-direction:column;gap:4.5mm;margin-top:6mm;min-height:0}
h3{font-size:13.5pt;font-weight:700;color:#18503E;margin-bottom:1.8mm}
main>h3{margin-bottom:-2.6mm}
footer{display:flex;align-items:center;gap:6mm;font-size:8pt;color:#5a6862;padding-top:3.5mm}
footer .site{margin-left:auto;font-weight:700;color:#18503E}
.logo{display:block}
ul{list-style:none}
.ticks li{position:relative;padding-left:7mm;margin-bottom:1.9mm}
.ticks li:before{content:"";position:absolute;left:0;top:.35mm;width:3.9mm;height:3.9mm;border:.4mm solid #1F7A5A;border-radius:.9mm;background:#fff}
.dots li{position:relative;padding-left:5mm;margin-bottom:1.5mm}
.dots li:before{content:"";position:absolute;left:.6mm;top:1.9mm;width:1.7mm;height:1.7mm;border-radius:50%;background:#1F7A5A}
.split{display:grid;grid-template-columns:1.25fr 1fr;gap:9mm}
.split.even{grid-template-columns:1fr 1fr}
.dots+.note{margin-top:4mm}
.note{background:#e6f1ec;border-radius:3mm;padding:3.6mm 4.5mm}
.small{font-size:8.6pt;color:#46544e}
.line{display:flex;align-items:flex-end;height:10mm;border-bottom:.3mm solid #8fa39a;font-size:9.5pt;font-weight:600;color:#18503E;padding-bottom:1mm}
.cover{padding:0;background:#CBE6EE}
.cover .top{background:#18503E;color:#fff;padding:15mm 15mm 10mm}
.cover h1{font-size:47pt;line-height:1;font-weight:700;margin-top:9mm;letter-spacing:-.01em}
.cover .top p{font-size:13.5pt;margin-top:4mm;color:#dcebe4}
.cover .art{flex:1;min-height:0;overflow:hidden;display:flex;justify-content:center}
.cover .art img{height:${h * 0.6}mm;margin-top:5mm}
.cover .details{background:#fff;padding:5mm 15mm 12mm;display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 9mm;position:relative}
.cover .details .line:last-child{grid-column:1/-1}
.stage{flex:1;display:grid;grid-template-columns:50mm 1fr 1fr;gap:6mm;border-radius:3.5mm;padding:4.5mm 5mm;background:#e6f1ec}
.stage .age b{display:block;font-size:16pt;line-height:1.1;font-weight:700;color:#18503E}
.stage .age i{display:block;font-style:normal;color:#46544e;margin:1mm 0 3mm}
.stage .age strong{display:block;font-size:12.5pt;font-weight:700}
.stage .age small{display:block;font-size:9pt;line-height:1.4;margin-top:.8mm}
.stage h3{font-size:11.5pt}
.stage .ticks li{font-size:9.8pt;line-height:1.35}
.s1{background:#e4eff5}.s2{background:#fbf0d8}.s3{background:#fae6e0}
.qs{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:0 9mm}
.q{border-bottom:.3mm solid #8fa39a;padding-top:2.5mm;font-size:9.8pt}
.q b{font-weight:600}
.groups{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:4.5mm}
.group{border:.4mm solid #b9d3c8;border-radius:3.5mm;padding:4.5mm 5mm}
.group .ticks li{margin-bottom:${tight ? 1.3 : 2.4}mm}
.group{padding-top:${tight ? 3.4 : 4.5}mm;padding-bottom:${tight ? 2 : 4.5}mm}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th{font-size:9.5pt;font-weight:600;text-align:left;color:#18503E;padding:1mm 1.5mm;background:#e6f1ec}
td,th{border:.25mm solid #9db3a9}
td{height:${tight ? 6.7 : 7.6}mm}
.week{table-layout:auto}
.week thead th{text-align:center;width:16.5mm}
.week thead th:first-child{width:auto}
.week td{height:${tight ? 10.5 : 12}mm}
.notes{flex:1;border:.4mm solid #b9d3c8;border-radius:3.5mm;padding:4mm 5mm;min-height:0}
.never,.call{border-radius:3.5mm;padding:4.5mm 5mm}
.never{background:#fae6e0}.never h3{color:#8a2b14}.never .dots li:before{background:#b3401f}
.call{border:.4mm solid #b9d3c8}.call p{margin-top:2.2mm;font-size:9.8pt}.call .line{height:8mm}
.sources{margin-top:auto}
`;

const out = path.join(ROOT, 'public/downloads');
fs.mkdirSync(out, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'puppy-plan-'));
try {
  for (const d of DOWNLOADS) {
    const [w, h] = d.size === 'A4' ? [210, 297] : [215.9, 279.4];
    const html = path.join(tmp, `${d.size}.html`);
    fs.writeFileSync(html, `<!doctype html><html lang="en"><meta charset="utf-8"><title>My puppy's first year: a printable plan from PawLabs</title><style>${css(w, h)}</style><body>${body}</body></html>`);
    execFileSync(chrome, ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer', '--virtual-time-budget=4000', `--print-to-pdf=${path.join(out, d.file)}`, pathToFileURL(html).href], {
      stdio: 'pipe',
      env: { ...process.env, ...(process.env.CHROME_LIBS ? { LD_LIBRARY_PATH: process.env.CHROME_LIBS } : {}) },
    });
    console.log(`[puppy-plan] ${d.file}: ${Math.round(fs.statSync(path.join(out, d.file)).size / 1024)} KB`);
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
