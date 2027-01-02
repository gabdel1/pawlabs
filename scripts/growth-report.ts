/**
 * Counts real visitors for the tests in docs/growth/plan-2026-12-24.md.
 *
 *   npx tsx scripts/growth-report.ts [--days=14] [--dry]
 *
 * The server keeps two weeks of logs, so each run saves the daily totals to
 * /var/backups/pawlabs/growth-counts.json. Run it at least every ten days.
 * Only totals are saved, never an address or a browser name.
 *
 * A visitor is one address and browser on one day that opened a page and then
 * loaded a file for it, which most robots do not. Left out: robots that say so,
 * crawlers in disguise (the same browser and network asked for robots.txt that
 * day) and this server's own checks. The owner's visits are not.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { spawn } from 'node:child_process';

const LOGS = '/var/log/nginx';
const STORE = '/var/backups/pawlabs/growth-counts.json';
const args = process.argv.slice(2);
const DAYS = Number(args.find((a) => a.startsWith('--days='))?.slice(7) ?? 14);
const DRY = args.includes('--dry');

const LINE = /^(\S+) \S+ \S+ \[(\d+)\/(\w+)\/(\d+):[^\]]+\] "(\S+) (\S+)[^"]*" (\d+) \S+ "([^"]*)" "([^"]*)"/;
const ROBOT = /bot|crawl|spider|slurp|facebookexternalhit|meta-|preview|curl|wget|python|headless|node|axios|go-http|java\/|scan|monitor|uptime|lighthouse/i;
const MONTHS = 'JanFebMarAprMayJunJulAugSepOctNovDec';
const SOURCES: [RegExp, string][] = [
  [/(^|\.)google\./, 'Google'], [/(^|\.)bing\./, 'Bing'], [/chatgpt\.com|openai\.com/, 'ChatGPT'],
  [/duckduckgo\./, 'DuckDuckGo'], [/facebook\.|fb\./, 'Facebook'], [/pinterest\./, 'Pinterest'], [/reddit\./, 'Reddit'],
];

interface Visitor { first?: string; pages: string[]; loaded: boolean; tags: Set<string>; files: Set<string>; game: string[]; photos: number; onward: boolean }
interface Day { lines: number; visitors: number; sources: Record<string, number>; tags: Record<string, number>; downloads: Record<string, number>; googleBreed: number; googleBreedToCompare: number; googleBreedLine?: number; game?: Record<string, number>; identifier?: Record<string, number>; muse?: Record<string, number>; googleTo?: Record<string, number> }

const own = new Set(['127.0.0.1', '::1', ...Object.values(os.networkInterfaces()).flat().map((n) => n!.address)]);
const lines: Record<string, number> = {};
const FIREWORKS = '/guides/dogs-and-fireworks';
// Pages opened by the program that builds link cards in Meta's assistant, Muse. The name is only what it calls itself.
const muse: Record<string, Record<string, number>> = {};
const seen = new Map<string, Visitor>();
const network = (day: string, ip: string, agent: string) => `${day} ${ip.split(/[.:]/).slice(0, 2).join('.')} ${agent}`;
const crawlers = new Set<string>();

function source(url: URL, referrer: string): string {
  const tag = url.searchParams.get('from');
  if (tag?.startsWith('fb')) return 'Facebook';
  if (/chatgpt/.test(url.searchParams.get('utm_source') ?? '')) return 'ChatGPT';
  let host = '';
  try { host = new URL(referrer).hostname; } catch { return tag ? `tag ${tag}` : 'Direct or unknown'; }
  if (host.endsWith('pawlabs.org')) return 'Direct or unknown';
  return SOURCES.find(([re]) => re.test(host))?.[1] ?? 'Other sites';
}

// Oldest first, so that the first page of a visit really is the first.
const files = fs.readdirSync(LOGS).filter((f) => /^access\.log/.test(f))
  .sort((a, b) => Number(b.match(/\d+/)?.[0] ?? 0) - Number(a.match(/\d+/)?.[0] ?? 0));
const cat = spawn('zcat', ['-f', ...files.map((f) => `${LOGS}/${f}`)]);
for await (const line of readline.createInterface({ input: cat.stdout })) {
  const m = LINE.exec(line);
  if (!m) continue;
  const [, ip, d, mon, y, method, target, status, referrer, agent] = m;
  const day = `${y}-${String(MONTHS.indexOf(mon) / 3 + 1).padStart(2, '0')}-${d}`;
  lines[day] = (lines[day] ?? 0) + 1;
  if (/^HatchFeed\//.test(agent) && method === 'GET' && status === '200') {
    const page = target.split('?')[0];
    if (!/\.[a-z0-9]{2,5}$/i.test(page)) {
      const m = (muse[day] ??= { cards: 0, fireworks: 0 });
      m.cards++;
      if (page === FIREWORKS) m.fireworks++;
    }
    continue;
  }
  const photo = method === 'POST' && target === '/api/breed-identify';
  if ((method !== 'GET' && !photo) || !/^(200|206|304)$/.test(status) || own.has(ip) || agent.length < 20 || ROBOT.test(agent)) continue;
  let url: URL;
  try { url = new URL(target, 'https://pawlabs.org'); } catch { continue; }
  if (url.pathname === '/robots.txt') crawlers.add(network(day, ip, agent));
  const key = `${day} ${ip} ${agent}`;
  let v = seen.get(key);
  if (!v) seen.set(key, (v = { pages: [], loaded: false, tags: new Set(), files: new Set(), game: [], photos: 0, onward: false }));
  if (photo) { v.photos++; continue; }
  const file = /\.[a-z0-9]{2,5}$/i.test(url.pathname);
  if (file) {
    if (referrer.startsWith('https://pawlabs.org')) v.loaded = true;
    const pdf = /^\/downloads\/pawlabs-(.+?)-(a4|letter)\.pdf$/.exec(url.pathname);
    if (pdf) {
      v.files.add(pdf[1]);
      const from = /^https:\/\/pawlabs\.org\/(breeds|compare)\/./.exec(referrer);
      if (from) v.files.add(`${pdf[1]} from ${from[1]}`);
    }
    const game = /^\/games\/count\/(finished|again|shared|tried)\.txt$/.exec(url.pathname);
    if (game) v.game.push(game[1]);
  } else {
    v.first ??= source(url, referrer);
    v.pages.push(url.pathname);
    if (v.photos && /^\/(breeds|compare|tools)\b/.test(url.pathname)) v.onward = true;
    const tag = url.searchParams.get('from');
    if (tag && /^[a-z0-9-]{2,30}$/.test(tag)) v.tags.add(tag);
  }
}

// Whether a breed page has the "Torn between two breeds?" line: a visitor who never saw it says nothing about it.
const hasLine = (page: string) => {
  try { return fs.readFileSync(path.join(import.meta.dirname, '..', 'dist', page, 'index.html'), 'utf8').includes('Torn between two breeds?'); } catch { return false; }
};
const add = (o: Record<string, number>, k: string) => { o[k] = (o[k] ?? 0) + 1; };
const days: Record<string, Day> = {};
for (const [day, n] of Object.entries(lines))
  days[day] = { lines: n, visitors: 0, sources: {}, tags: {}, downloads: {}, googleBreed: 0, googleBreedToCompare: 0, ...(muse[day] && { muse: { ...muse[day], landed: 0 } }) };
for (const [key, v] of seen) {
  if (!v.loaded || !v.pages.length) continue;
  const [date, ip] = key.split(' ', 2);
  if (crawlers.has(network(date, ip, key.slice(date.length + ip.length + 2)))) continue;
  const day = days[date];
  day.visitors++;
  add(day.sources, v.first!);
  if (day.muse && v.pages[0] === FIREWORKS && v.first === 'Direct or unknown') day.muse.landed++;
  v.tags.forEach((t) => add(day.tags, t));
  v.files.forEach((f) => add(day.downloads, f));
  if (v.game.includes('tried')) add((day.game ??= {}), 'tried');
  if (v.game.includes('finished')) {
    day.game ??= {};
    add(day.game, 'players');
    if (v.game.some((g) => g === 'again' || g === 'shared')) add(day.game, 'back');
    day.game.rounds = (day.game.rounds ?? 0) + v.game.filter((g) => g === 'finished').length;
  }
  if (v.photos) {
    day.identifier ??= {};
    add(day.identifier, 'users');
    if (v.onward) add(day.identifier, 'onward');
    day.identifier.photos = (day.identifier.photos ?? 0) + v.photos;
  }
  if (v.first === 'Google') add((day.googleTo ??= {}), v.pages[0]);
  if (v.first === 'Google' && /^\/breeds\/./.test(v.pages[0])) {
    day.googleBreed++;
    if (hasLine(v.pages[0])) {
      day.googleBreedLine = (day.googleBreedLine ?? 0) + 1;
      if (v.pages.some((p) => /-vs-/.test(p) && p.startsWith('/compare/'))) day.googleBreedToCompare++;
    }
  }
}

// A day half gone from the logs has fewer lines than when it was saved whole: keep the fuller count.
const store: Record<string, Day> = fs.existsSync(STORE) ? JSON.parse(fs.readFileSync(STORE, 'utf8')) : {};
for (const [day, now] of Object.entries(days)) if (!store[day] || now.lines >= store[day].lines) store[day] = now;
if (!DRY) {
  const sorted = Object.fromEntries(Object.entries(store).sort());
  fs.writeFileSync(`${STORE}.tmp`, JSON.stringify(sorted, null, 1), { mode: 0o600 });
  fs.renameSync(`${STORE}.tmp`, STORE);
}

const sum = (pick: (d: Day) => Record<string, number>, over = Object.values(store)) => {
  const t: Record<string, number> = {};
  for (const d of over) for (const [k, n] of Object.entries(pick(d))) t[k] = (t[k] ?? 0) + n;
  return Object.entries(t).sort((a, b) => b[1] - a[1]);
};
const show = (rows: [string, number][]) => rows.map(([k, n]) => `${k} ${n}`).join(', ') || 'none';
const recent = Object.entries(store).sort().slice(-DAYS);
const known = (d: Day) => Object.entries(d.sources).reduce((t, [k, n]) => t + (k === 'Direct or unknown' ? 0 : n), 0);

console.log(`Day          Known source  Direct  Where from`);
for (const [day, d] of recent)
  console.log(`${day}  ${String(known(d)).padStart(12)}  ${String(d.sources['Direct or unknown'] ?? 0).padStart(6)}  ${show(Object.entries(d.sources).filter(([k]) => k !== 'Direct or unknown').sort((a, b) => b[1] - a[1]))}`);
const total = recent.reduce((t, [, d]) => t + known(d), 0);
console.log(`\nFrom a known source: ${(total / recent.length).toFixed(1)} a day over ${recent.length} days (5.6 when the plan was made)`);

const all = Object.values(store);
const plan = Object.entries(store).filter(([d]) => d >= '2026-12-24').map(([, d]) => d);
const count = (rows: [string, number][], test: (k: string) => boolean) => rows.filter(([k]) => test(k)).reduce((t, [, n]) => t + n, 0);
const tags = sum((d) => d.tags, plan);
const downloads = sum((d) => d.downloads, all);
console.log(`Facebook links:      ${count(tags, (k) => k.startsWith('fb'))} of 30 (${show(tags.filter(([k]) => k.startsWith('fb')))})`);
console.log(`Other tagged links:  ${show(tags.filter(([k]) => !k.startsWith('fb')))}`);
console.log(`Puppy plan:          ${count(downloads, (k) => k === 'puppy-plan')} of 30 downloads (${count(downloads, (k) => k === 'puppy-plan from breeds')} straight from a breed page, ${count(downloads, (k) => k === 'puppy-plan from compare')} from a comparison)`);
console.log(`Fireworks night:     ${count(downloads, (k) => k === 'fireworks-night')} downloads`);
console.log(`Storm plan:          ${count(downloads, (k) => k === 'storm-day')} downloads (since 2 January)`);
console.log(`Google lands on:     ${show(sum((d) => d.googleTo ?? {}, recent.slice(-7).map(([, d]) => d)).slice(0, 8))} (last 7 days)`);
console.log(`Breeds A to Z:       ${count(sum((d) => d.googleTo ?? {}, all), (k) => k === '/guides/dog-breeds-a-to-z')} of 20 visitors from Google by 2 February`);
console.log(`Lookalike breeds:    ${count(sum((d) => d.googleTo ?? {}, all), (k) => k === '/guides/dog-breeds-that-look-alike')} of 20 visitors from Google by 13 February`);
console.log(`Google to a breed:   ${plan.reduce((t, d) => t + d.googleBreed, 0)} visitors; ${plan.reduce((t, d) => t + (d.googleBreedLine ?? 0), 0)} of 40 saw a head-to-head line, ${plan.reduce((t, d) => t + d.googleBreedToCompare, 0)} opened one`);
const game = Object.fromEntries(sum((d) => d.game ?? {}, all));
console.log(`Guess the breed:     ${game.rounds ?? 0} of 50 finished rounds, ${game.back ?? 0} of ${game.players ?? 0} players shared or played again (1 in 10 needed); ${game.tried ?? 0} people answered the single question on a breed or comparison page (since 30 December)`);
const id = (from: string, to = '9') => Object.fromEntries(sum((d) => d.identifier ?? {}, Object.entries(store).filter(([d]) => d >= from && d < to).map(([, d]) => d)));
const idLine = (o: Record<string, number>) => `${o.users ?? 0} people, ${o.photos ?? 0} photos, ${o.onward ?? 0} then opened a breed, comparison or tool`;
console.log(`Photo identifier:    ${idLine(id('2026-12-29'))} since the result page changed (goal 4 in 10); before: ${idLine(id('0', '2026-12-29'))}`);
const museDays = Object.entries(store).filter(([d, x]) => d >= '2026-12-23' && x.muse).map(([d, x]) => `${d.slice(5)} ${x.muse!.fireworks}/${x.muse!.landed}`);
console.log(`Meta AI cards:       fireworks guide, cards made / people who then landed with no source: ${museDays.slice(-10).join(', ') || 'none'} (new card since 28 December)`);
