/**
 * Two to four breeds side by side: photos and facts, the biggest differences in
 * words, then a bar per breed for every trait.
 *
 * Returns an HTML string so the comparison articles (at build) and the picker
 * on /compare (in the browser) draw exactly the same thing. Styles are in
 * src/styles/faceoff.css.
 */
import { CRITERIA, DEFAULT_CRITERIA } from './breed-criteria';

export const FACEOFF_MAX = 4;

export interface FaceoffBreed {
  name: string;
  slug: string;
  image: string | null;
  size: string | null;
  weight: string | null;
  lifespan: string | null;
  traits: Partial<Record<string, number | null>> | undefined;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Gaps of one point are within the give of a 1-10 rating, so they are not called differences. */
const MIN_GAP = 2;

function differences(breeds: FaceoffBreed[], keys: string[]): string {
  const pair = breeds.length === 2;
  const found = keys
    .flatMap((key) => {
      const c = CRITERIA[key];
      const ranked = breeds
        .map((b, i) => ({ i, name: b.name, v: c.value(b.traits, b.size) }))
        .filter((e): e is { i: number; name: string; v: number } => e.v != null)
        .sort((a, b) => b.v - a.v);
      if (ranked.length < breeds.length) return [];
      const [first, second] = ranked;
      const last = ranked[ranked.length - 1];
      const beforeLast = ranked[ranked.length - 2];
      const top = { who: first, says: pair ? c.more : c.most, gap: first.v - second.v, scores: `${c.label}: ${first.v} against ${second.v}${pair ? '' : ' for the next highest'}` };
      const bottom = { who: last, says: c.least, gap: beforeLast.v - last.v, scores: `${c.label}: ${last.v} against ${beforeLast.v} for the next lowest` };
      // One line per score. Between two breeds the top line already says it all.
      return [!pair && bottom.gap > top.gap ? bottom : top];
    })
    .filter((d) => d.gap >= MIN_GAP)
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 4);

  if (!found.length) {
    return `<p class="fo-close">${pair ? 'These two are close: no score here differs by more than a point.' : 'No breed stands clear of the others on any score here.'}</p>`;
  }
  return `<h3 class="fo-h">${pair ? 'The biggest differences' : 'Where one stands out'}</h3>
  <ul class="fo-diffs">${found.map((d) => `<li class="fo-c${d.who.i}"><strong>The ${esc(d.who.name)} ${d.says}</strong><span>${d.scores}</span></li>`).join('')}</ul>`;
}

/** "Beagle vs Poodle", or "Beagle, Poodle and Pug" for more than two. */
export const faceoffTitle = (names: string[]): string =>
  names.length === 2 ? names.join(' vs ') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

export function renderFaceoff(breeds: FaceoffBreed[], criteria: string[] = DEFAULT_CRITERIA): string {
  const cards = breeds
    .map((b, i) => {
      const facts = [['Size', b.size], ['Weight', b.weight], ['Life span', b.lifespan]].filter(([, v]) => v) as [string, string][];
      return `<div class="fo-breed fo-c${i}">
      <a class="fo-photo" href="/breeds/${esc(b.slug)}" tabindex="-1" aria-hidden="true">${b.image ? `<img src="${esc(b.image)}" alt="" width="640" height="640" loading="lazy" decoding="async">` : ''}</a>
      <div class="fo-about">
        <h3 class="fo-name"><a href="/breeds/${esc(b.slug)}">${esc(b.name)}</a></h3>
        <dl class="fo-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
    </div>`;
    })
    .join('');

  const traits = criteria
    .map((key) => {
      const c = CRITERIA[key];
      const rows = breeds
        .map((b, i) => {
          const v = c.value(b.traits, b.size);
          return `<li class="fo-c${i}"><span class="fo-who">${esc(b.name)}</span><span class="fo-score">${v ?? 'No score'}</span>
          <span class="fo-bar" aria-hidden="true"><span style="width:${(v ?? 0) * 10}%"></span></span></li>`;
        })
        .join('');
      return `<div class="fo-trait"><h4>${c.label}</h4><p>${c.hint}</p><ul>${rows}</ul></div>`;
    })
    .join('');

  return `<div class="fo fo-n${breeds.length}">
  <div class="fo-breeds">${cards}${breeds.length === 2 ? '<span class="fo-vs" aria-hidden="true">vs</span>' : ''}</div>
  ${differences(breeds, criteria)}
  <h3 class="fo-h">Scores out of 10</h3>
  <div class="fo-traits">${traits}</div>
</div>`;
}
