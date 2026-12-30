/** What the game page and the single question on other pages share, so both ask the same dog on the same day. */
export interface Dog { s: string; i: string; w: number; h: number; q: string; f: string; c: string[] }
export type Mark = 0 | 1 | 2; // wrong, right with the hint, right without it

/** Today's finished round, and the first dog answered on another page. Both stay in the player's browser. */
export const KEY = 'pawlabs-guess-the-breed';
export const FIRST = 'pawlabs-guess-the-breed-first';

/** Small seeded generator, so a day gives every player the same dogs in the same order. */
export const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const shuffle = <T,>(list: T[], rnd: () => number) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const dayNumber = (now = new Date()) => Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);

/** The day's five. Goes through every dog before one comes back. */
export const dogsOf = (day: number, dogs: Dog[]) => {
  const perCycle = Math.floor(dogs.length / 5);
  return shuffle(dogs, random(Math.floor(day / perCycle) * 7919)).slice((day % perCycle) * 5, (day % perCycle) * 5 + 5);
};

export const read = <T,>(key: string): T | null => {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; }
};
export const save = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
};

export const count = (what: string) => { fetch(`/games/count/${what}.txt`, { cache: 'no-store' }).catch(() => {}); };
export const verdict = (right: boolean, name: string) => `${right ? 'Yes' : 'No'}, it’s ${/^[AEIOU]/.test(name) ? 'an' : 'a'} ${name}.`;
