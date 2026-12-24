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

type Range = [min: number | null, max: number | null];

export interface FaceoffBreed {
  name: string;
  slug: string;
  image: string | null;
  size: string | null;
  weight: string | null;
  lifespan: string | null;
  /** The figures behind `weight` and `lifespan`. Either end may be missing: "up to 7 lb", "99 lb and up". */
  weightRange: Range;
  lifeRange: Range;
  /** Median life span in the 2024 UK study, where the breed is in it. A check on `lifeRange`, never shown. */
  studyLife: number | null;
  traits: Partial<Record<string, number | null>> | undefined;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Gaps of one point are within the give of a 1-10 rating, so they are not called differences. */
const MIN_GAP = 2;

/** The middle of a range, or its one figure. */
const middle = ([min, max]: Range): number | null => (min && max ? (min + max) / 2 : min || max || null);

/**
 * Whether two ranges are apart enough to call one breed heavier or longer-lived.
 * A little overlap is allowed, as a small male of one breed can match a large
 * female of the other. It stops a breed with several sizes, such as the Poodle,
 * being called heavier than a Beagle on the strength of its largest.
 */
function apart(a: Range, b: Range): boolean {
  const [aLow, aHigh, bLow, bHigh] = [a[0] || 0, a[1] || Infinity, b[0] || 0, b[1] || Infinity];
  const shared = Math.min(aHigh, bHigh) - Math.max(aLow, bLow);
  return shared <= 0 || shared <= Math.min(aHigh - aLow, bHigh - bLow) / 4;
}

/**
 * Kennel club life spans and measured ones disagree for about one pair in ten.
 * So the claim must also hold, by half a year, with the UK study's median in
 * place of the middle of the listed span for each breed the study covers.
 */
const studyAgrees = (longer: FaceoffBreed, shorter: FaceoffBreed): boolean =>
  (longer.studyLife ?? middle(longer.lifeRange)!) - (shorter.studyLife ?? middle(shorter.lifeRange)!) >= 0.5;

/**
 * "Up to 7 lb" is a show limit that many pets go over (UK pet Yorkies: about
 * 11 lb), so a breed listed that way has to be half the other's weight or less.
 */
const weightHolds = (heavier: FaceoffBreed, lighter: FaceoffBreed): boolean =>
  lighter.weightRange[0] != null || middle(heavier.weightRange)! / middle(lighter.weightRange)! >= 2;

/** A single figure ("16 years") is not a usual span, so it cannot be compared as one. */
const isSpan = ([min, max]: Range): boolean => min !== max;

interface Fact {
  label: string;
  shown: 'weight' | 'lifespan';
  range: 'weightRange' | 'lifeRange';
  /** Whether the figures can carry the claim that `a` is above `b`. */
  backed: (a: FaceoffBreed, b: FaceoffBreed) => boolean;
  /** Whether the higher middle figure is far enough above the lower one to mention. */
  clear: (high: number, low: number) => boolean;
  more: (high: number, low: number) => string;
  most: string;
  least: string;
  nextUp: string;
  nextDown: string;
}

const FACTS: Fact[] = [
  {
    label: 'Weight', shown: 'weight', range: 'weightRange',
    backed: weightHolds,
    clear: (high, low) => high / low >= 1.25,
    more: (high, low) => (high / low >= 1.5 ? 'is much heavier' : 'is heavier'),
    most: 'is the heaviest', least: 'is the lightest', nextUp: 'the next heaviest', nextDown: 'the next lightest',
  },
  {
    label: 'Life span', shown: 'lifespan', range: 'lifeRange',
    backed: (a, b) => isSpan(a.lifeRange) && isSpan(b.lifeRange) && studyAgrees(a, b),
    clear: (high, low) => high - low >= 2,
    more: () => 'usually lives longer',
    most: 'usually lives longest', least: 'usually has the shortest life', nextUp: 'the next longest', nextDown: 'the next shortest',
  },
];

interface Difference { who: number; says: string; detail: string }

/** Weight and life span are measured, not scored, so they come before the scores. */
function factDifferences(breeds: FaceoffBreed[]): Difference[] {
  return FACTS.flatMap((f) => {
    const ranked = breeds
      .map((b, i) => ({ i, range: b[f.range], text: b[f.shown], mid: middle(b[f.range]) }))
      .filter((e): e is typeof e & { mid: number } => e.mid != null)
      .sort((a, b) => b.mid - a.mid);
    if (ranked.length < breeds.length) return [];
    const [first, second] = ranked;
    const last = ranked[ranked.length - 1];
    const beforeLast = ranked[ranked.length - 2];
    const standsOut = (e: typeof first) =>
      ranked.every((o) => {
        if (o === e) return true;
        const [high, low] = o.mid > e.mid ? [o, e] : [e, o];
        return apart(e.range, o.range) && f.backed(breeds[high.i], breeds[low.i]);
      });
    const top = f.clear(first.mid, second.mid) && standsOut(first);
    if (breeds.length === 2) {
      return top ? [{ who: first.i, says: f.more(first.mid, second.mid), detail: `${f.label}: ${first.text} against ${second.text}` }] : [];
    }
    const bottom = f.clear(beforeLast.mid, last.mid) && standsOut(last);
    // One line each, for whichever end is further from its neighbour.
    if (bottom && (!top || beforeLast.mid / last.mid > first.mid / second.mid)) {
      return [{ who: last.i, says: f.least, detail: `${f.label}: ${last.text} against ${beforeLast.text} for ${f.nextDown}` }];
    }
    return top ? [{ who: first.i, says: f.most, detail: `${f.label}: ${first.text} against ${second.text} for ${f.nextUp}` }] : [];
  });
}

function differences(breeds: FaceoffBreed[], keys: string[]): string {
  const pair = breeds.length === 2;
  const scores = keys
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
    .slice(0, 4)
    .map((d): Difference => ({ who: d.who.i, says: d.says, detail: d.scores }));
  const found = [...factDifferences(breeds), ...scores];

  if (!found.length) {
    return `<p class="fo-close">${pair ? 'These two are close: nothing here clearly separates them.' : 'No breed here stands clear of the others.'}</p>`;
  }
  return `<h3 class="fo-h">${pair ? 'The biggest differences' : 'Where one stands out'}</h3>
  <ul class="fo-diffs">${found.map((d) => `<li class="fo-c${d.who}"><strong>The ${esc(breeds[d.who].name)} ${d.says}</strong><span>${esc(d.detail)}</span></li>`).join('')}</ul>`;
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
