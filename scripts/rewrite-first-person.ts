/**
 * Propose third-person rewrites for breed copy written as invented experience.
 *
 *   npx tsx scripts/rewrite-first-person.ts --slugs=cavalier-king-charles-spaniel,harrier
 *   npx tsx scripts/rewrite-first-person.ts --all [--force]
 *
 * WRITES PROPOSALS ONLY. Nothing here touches the CMS. Each breed gets
 * data/rewrites/first-person/<slug>.json holding the original HTML, the
 * proposed HTML, and a per-paragraph record of what changed and why it passed.
 * scripts/apply-first-person-rewrites.ts applies them, after review.
 *
 * Why sentence-level: the profiles mix real breed information with invented
 * anecdote ("I've watched a Cavalier curl up on a toddler's lap"). Letting a
 * model rewrite whole paragraphs put the true sentences at risk too — early
 * runs dropped warnings and thresholds that had nothing first-person in them.
 * So only sentences containing a first-person hit are sent for editing; every
 * other sentence, and every untouched paragraph, is kept byte for byte.
 *
 * Every edited paragraph must pass, or it is not applied:
 *   - no first-person hits remain
 *   - no number appears that was not in the original (an invented fact)
 *   - edited sentences are not longer than the originals
 *   - a second model call, reviewing before/after, finds no broken grammar,
 *     added claim, dropped fact, or anecdote inflated into a breed-wide claim.
 *     Health terms and figures that vanished are put to the reviewer
 *     explicitly: losing a real warning or a feeding amount fails, losing an
 *     invented case ("a Pumi I cared for developed itchy skin", "after three
 *     hours on the trail") is the point.
 * Paragraphs that still fail after two corrective passes keep their original
 * text and are listed.
 */

import fs from 'node:fs';
import path from 'node:path';
import { findFirstPerson } from '../src/lib/first-person';

const XAI_API_URL = 'https://api.x.ai/v1/chat/completions';
// Reasoning models for both passes: the non-reasoning model generalised
// anecdotes into breed-wide claims when editing, and flagged sound sentences as
// fragments when reviewing. Slower (~2 min a breed), but far fewer held back.
const MODEL = process.env.REWRITE_MODEL || 'grok-4.20-0309-reasoning';
const REVIEW_MODEL = process.env.REVIEW_MODEL || 'grok-4.20-0309-reasoning';
const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const OUT_DIR = path.resolve(process.cwd(), 'data/rewrites/first-person');
const CONCURRENCY = Number(process.env.CONCURRENCY || 8);

for (const line of fs.readFileSync(path.resolve(process.cwd(), 'cms/.env'), 'utf-8').split('\n')) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}

const args = process.argv.slice(2);
const slugArg = args.find((a) => a.startsWith('--slugs='))?.split('=')[1]?.split(',').filter(Boolean);
const doAll = args.includes('--all');
const force = args.includes('--force');
// Re-run only the held-back paragraphs of existing proposals.
const retryHeld = args.includes('--retry-held');

/** Conditions and body systems a rewrite must never lose. */
const HEALTH_TERMS = [
  'dysplasia', 'syringomyelia', 'mitral', 'valve', 'heart', 'cardiac', 'cardiomyopathy', 'murmur',
  'retinal', 'atrophy', 'cataract', 'glaucoma', 'eye', 'blind', 'deaf', 'epilep', 'seizure',
  'cancer', 'tumou?r', 'lymphoma', 'osteosarcoma', 'bloat', 'torsion', 'gastric', 'patella', 'luxat',
  'thyroid', 'kidney', 'renal', 'liver', 'allerg', 'skin', 'ear infection', 'dental', 'teeth',
  'spine', 'spinal', 'disc', 'ivdd', 'joint', 'hip', 'elbow', 'arthritis', 'brachycephalic',
  'breathing', 'airway', 'entropion', 'ectropion', 'willebrand', 'myelopathy', 'addison', 'cushing',
  'diabet', 'obes', 'weight gain', 'overheat', 'heatstroke', 'lifespan', 'vet',
];
const HEALTH_RE = HEALTH_TERMS.map((t) => new RegExp(`\\b${t}`, 'i'));

const numbersIn = (text: string) =>
  new Set((text.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(',', '')));

const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

interface Block {
  /** Position of the block in the document, for reassembly. */
  index: number;
  tag: string;
  inner: string;
}

/** Split HTML into its block elements, keeping everything between them. */
function splitBlocks(html: string): { parts: (string | Block)[]; blocks: Block[] } {
  const parts: (string | Block)[] = [];
  const blocks: Block[] = [];
  const re = /<(h[1-6]|p|li|blockquote)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    if (m.index > last) parts.push(html.slice(last, m.index));
    const block: Block = { index: blocks.length, tag: m[1].toLowerCase() + (m[2] ?? ''), inner: m[3] };
    parts.push(block);
    blocks.push(block);
    last = re.lastIndex;
  }
  if (last < html.length) parts.push(html.slice(last));
  return { parts, blocks };
}

function join(parts: (string | Block)[], replacements: Map<number, string>): string {
  return parts
    .map((p) => {
      if (typeof p === 'string') return p;
      const inner = replacements.has(p.index) ? replacements.get(p.index)! : p.inner;
      // An emptied paragraph was pure anecdote; drop the element entirely.
      if (!inner.trim()) return '';
      const tagName = p.tag.split(/\s/)[0];
      return `<${p.tag}>${inner}</${tagName}>`;
    })
    .join('');
}

/** Abbreviations that end in a full stop without ending a sentence. */
const ABBREV = /\b(?:St|Dr|Mr|Mrs|Ms|Mt|vs|approx|e\.g|i\.e)\.$/;

/** Sentences of a paragraph, each with the whitespace that followed it, so they rejoin exactly. */
function splitSentences(inner: string): { text: string; sep: string }[] {
  const out: { text: string; sep: string }[] = [];
  const re = /(?<=[.!?][”’"')]?)(\s+)(?=[A-Z0-9‘“"'(])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(inner))) {
    const text = inner.slice(last, m.index);
    if (ABBREV.test(text)) continue;
    out.push({ text, sep: m[1] });
    last = m.index + m[1].length;
  }
  out.push({ text: inner.slice(last), sep: '' });
  return out;
}

function assemble(sentences: { text: string; sep: string }[], edits: Map<number, string>): string {
  return sentences
    .map((s, i) => ({ text: edits.has(i) ? edits.get(i)!.trim() : s.text, sep: s.sep || ' ' }))
    .filter((s) => s.text)
    .map((s) => s.text + s.sep)
    .join('')
    .trim();
}

async function grok(system: string, user: string, temperature: number, model = MODEL): Promise<any> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) throw new Error('XAI_API_KEY is not set');
  const res = await fetch(XAI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature,
      max_tokens: 6000,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
    signal: AbortSignal.timeout(300000),
  });
  if (!res.ok) throw new Error(`xAI ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const content = (await res.json()).choices?.[0]?.message?.content ?? '';
  return JSON.parse(content.trim().replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, ''));
}

const EDIT_PROMPT = `You are an editor removing invented first-person experience from dog breed profiles.

The profiles were drafted with AI assistance, and this is disclosed on the page. The drafts were written as though by a person with years of hands-on experience: "I've watched a Cavalier curl up on a toddler's lap", "a Pumi I fostered", "I always tell people". None of that experience is real, and it contradicts the disclosure. Your job is to remove the narrator while keeping every true statement about the breed.

You receive paragraphs split into numbered sentences. Only the sentences marked "edit": true contain first person. Return a replacement for each of those sentences and nothing else; the unmarked sentences are kept exactly as they are and are shown only so your replacement reads naturally beside them.

For each marked sentence:
1. Remove the first person entirely: no I, I've, I'd, I'm, me, my, mine, myself, "we've seen", "in our experience".
2. If it states a general fact or advice through the narrator, keep the fact and drop the narrator.
   "I've found that a couple of 20- to 30-minute walks each day keeps them happy" → "A couple of 20- to 30-minute walks each day keeps them happy."
   "I always tell people to budget for vet visits" → "Budget for regular vet visits."
   "I've had to teach owners to wipe the ears with a vet-approved solution" → "Wipe the inside of the ears with a vet-approved solution."
3. If it is only an invented incident (a specific dog, a specific day, a foster, a client, "one I knew") and the paragraph already states the trait it illustrates, return "" to delete it.
4. If the incident is the only place a trait, need or warning appears, keep that as a plain statement no stronger than the original: "I've met breeders who still emphasise temperament" → "Some breeders still emphasise temperament", not "Breeders emphasise temperament". "I've seen one shred a cushion in under an hour when it missed a walk" → "A Pumi that misses its exercise can turn destructive quickly."
5. An invented case that is the only support for a health, diet or medical recommendation is deleted, not generalised — one made-up dog is not evidence. "A Pumi I cared for developed itchy skin on a grain-heavy diet, and switching to grain-free helped" → "" (keep any general advice already in the paragraph, such as "watch for food allergies").
6. NEVER ADD anything: no new fact, figure, example, health claim or recommendation the sentence does not already contain.
7. Write natural, grammatical English that fits the sentences around it. Avoid stiff passives like "time must be dedicated" or "this breed should not be chosen"; use "you", "owners" or the breed name as the subject. Addressing the reader as "you" is fine.
8. Keep the original spelling conventions and curly apostrophes, and any HTML inline tags exactly as given.

Return ONLY JSON: { "edits": [ { "p": <paragraph id>, "n": <sentence number>, "text": "<replacement, or empty string to delete>" } ] } with exactly one entry per marked sentence.`;

const REVIEW_PROMPT = `You review edits to dog breed profiles. An editor removed invented first-person experience ("I've seen", "a dog I fostered") from each paragraph. The editor was allowed to delete invented incidents and to drop the narrator from sentences. Nothing else.

For each pair, report problems in the AFTER text only:
- "ungrammatical": a sentence that is broken, incomplete, or no longer makes sense beside its neighbours (for example it refers to something that was deleted). Quote it.
- "added": a claim, figure, example or recommendation in AFTER that BEFORE does not support. Quote it.
- "dropped": a general fact or piece of advice about the breed from BEFORE that is missing in AFTER. Deleting an invented incident ("I fostered one who...", "I've spent evenings doing X") is correct and is NOT a dropped fact, as long as the breed information it carried (a need, a health sign, a behaviour) still appears somewhere in AFTER. Only report it when that information is gone from AFTER entirely. Quote the BEFORE text.
- "overstated": an incident or a "some/a few" observation turned into a claim about the whole breed ("I've met breeders who X" → "Breeders X"; "one I knew did X" → "Cavaliers do X"). Hedged forms — "some", "can", "may", "often" — are correct and are NOT overstated, EXCEPT for a remembered outcome: a single dog's result ("one I cared for improved on grain-free food", "his itching cleared up after X") turned into a recommendation ("switching to grain-free can help") is overstated even when hedged. Routine care instructions the narrator gave or followed — cleaning ears, portion sizes, brushing schedules — are fine as plain advice ("Wipe the ears with a vet-approved solution", "Feed about 2 cups a day") and are NOT overstated. Quote it.

Some pairs list "healthTermsGone": health words present in BEFORE but absent in AFTER. Decide whether a real general health fact or warning was lost (report it as "dropped") or whether the words only belonged to a deleted invented case (fine, report nothing).

Some pairs list "numbersGone": figures present in BEFORE but absent in AFTER. Guidance figures — feeding amounts, protein percentages, exercise minutes, lifespans, ages, weights — are facts and must survive even when the narrator stated them ("I've fed several on 25-30% protein" → keep the 25-30% protein guidance); report a lost one as "dropped". Figures that only described an invented incident ("in under an hour", "after three hours on the trail") may go.

Also check that every remaining sentence still makes sense without the deleted ones: "Puppies need even more" after the sentence it compared with was removed is "ungrammatical".

Report a problem only if you can say concretely what is wrong in the "reason". A complete imperative ("Wipe the ears weekly.") is grammatical. Plain, slightly repetitive or less vivid wording is NOT a problem. Do not report style preferences. Return ONLY JSON:
{ "reviews": [ { "id": <number>, "problems": [ { "type": "ungrammatical"|"added"|"dropped"|"overstated", "quote": "...", "reason": "..." } ] } ] }
with one entry per pair; an empty problems array means the edit is fine.`;

interface Paragraph {
  id: number;
  original: string;
  sentences: { text: string; sep: string }[];
  /** Indices of the sentences containing first person. */
  marked: number[];
}

/** Ask for replacements of the marked sentences; returns paragraph id → sentence → text. */
async function editSentences(breedName: string, paragraphs: Paragraph[], fixes?: string[]) {
  const payload = paragraphs.map((p) => ({
    id: p.id,
    sentences: p.sentences.map((s, n) => ({ n, text: s.text, edit: p.marked.includes(n) })),
  }));
  const user = [
    `Breed: ${breedName}`,
    fixes?.length ? `\nYour previous attempt had these problems — fix exactly these:\n${fixes.map((f) => `  - ${f}`).join('\n')}\n` : '',
    JSON.stringify({ paragraphs: payload }, null, 2),
  ].join('\n');
  const parsed = await grok(EDIT_PROMPT, user, 0.2);
  const out = new Map<number, Map<number, string>>();
  for (const e of parsed.edits ?? []) {
    const p = Number(e.p);
    if (!out.has(p)) out.set(p, new Map());
    out.get(p)!.set(Number(e.n), String(e.text ?? ''));
  }
  return out;
}

/** Second opinion on what string checks can't see: grammar, invented claims, lost facts. */
async function reviewParagraphs(
  breedName: string,
  pairs: { id: number; before: string; after: string; healthTermsGone?: string[]; numbersGone?: string[] }[],
) {
  const parsed = await grok(REVIEW_PROMPT, `Breed: ${breedName}\n\n${JSON.stringify({ pairs }, null, 2)}`, 0, REVIEW_MODEL);
  const out = new Map<number, string[]>();
  for (const r of parsed.reviews ?? []) {
    out.set(Number(r.id), (r.problems ?? [])
      .filter((p: any) => String(p.reason ?? '').trim())
      .map((p: any) => `${p.type}: "${String(p.quote ?? '').slice(0, 300)}" (${String(p.reason).slice(0, 200)})`));
  }
  return out;
}

interface Check {
  id: number;
  before: string;
  after: string;
  firstPersonLeft: string[];
  healthLost: string[];
  numbersAdded: string[];
  numbersDropped: string[];
  missingEdits: number[];
  /** Unedited sentences that a replacement repeated. */
  duplicated: string[];
  grew: boolean;
  /** Problems the review pass found; filled in after the string checks pass. */
  review: string[];
  ok: boolean;
}

function check(p: Paragraph, edits: Map<number, string>): Check {
  const after = assemble(p.sentences, edits);
  const b = plain(p.original);
  const a = plain(after);
  const editedBefore = plain(p.marked.map((n) => p.sentences[n].text).join(' '));
  const editedAfter = plain(p.marked.map((n) => edits.get(n) ?? '').join(' '));
  const firstPersonLeft = findFirstPerson(after).map((h) => h.match);
  const healthLost = HEALTH_TERMS.filter((_, i) => HEALTH_RE[i].test(editedBefore) && !HEALTH_RE[i].test(a));
  const nb = numbersIn(b);
  const na = numbersIn(a);
  const numbersAdded = [...na].filter((n) => !nb.has(n));
  const numbersDropped = [...nb].filter((n) => !na.has(n));
  const missingEdits = p.marked.filter((n) => !edits.has(n));
  const norm = (x: string) => plain(x).toLowerCase().replace(/[^a-z0-9 ]/g, '');
  const replacements = p.marked.map((n) => norm(edits.get(n) ?? ''));
  const duplicated = p.sentences
    .filter((_, n) => !p.marked.includes(n))
    .map((x) => x.text)
    .filter((x) => norm(x).length > 25 && replacements.some((r) => r.includes(norm(x))));
  const grew = editedAfter.length > editedBefore.length + 20;
  const ok = !firstPersonLeft.length && !numbersAdded.length && !missingEdits.length && !duplicated.length && !grew;
  return { id: p.id, before: p.original, after, firstPersonLeft, healthLost, numbersAdded, numbersDropped, missingEdits, duplicated, grew, review: [], ok };
}

const problemsOf = (checks: Check[]) =>
  checks.flatMap((c) => [
    ...(c.firstPersonLeft.length ? [`paragraph ${c.id}: first person remains (${c.firstPersonLeft.join(', ')})`] : []),
    ...(c.numbersAdded.length ? [`paragraph ${c.id}: new numbers not in the original (${c.numbersAdded.join(', ')}) — remove them`] : []),
    ...(c.missingEdits.length ? [`paragraph ${c.id}: no replacement returned for sentence(s) ${c.missingEdits.join(', ')}`] : []),
    ...c.duplicated.map((x) => `paragraph ${c.id}: a replacement repeats a neighbouring sentence that is kept anyway — return only the replacement: "${x}"`),
    ...(c.grew ? [`paragraph ${c.id}: replacements are longer than the originals — shorten them`] : []),
    ...c.review.map((r) => `paragraph ${c.id}: reviewer found ${r} — fix it`),
  ]);

/**
 * `passed` carries paragraphs that already passed in an earlier run
 * (--retry-held): they are kept as they are and only the rest is edited,
 * starting from the problems recorded last time.
 */
async function processField(breedName: string, html: string, passed = new Map<number, Check>(), priorProblems: string[] = []) {
  const { parts, blocks } = splitBlocks(html);
  const paragraphs: Paragraph[] = blocks
    .filter((b) => !passed.has(b.index) && findFirstPerson(b.inner).length > 0)
    .map((b) => {
      const sentences = splitSentences(b.inner);
      const marked = sentences.map((s, n) => (findFirstPerson(s.text).length ? n : -1)).filter((n) => n >= 0);
      return { id: b.index, original: b.inner, sentences, marked };
    });
  if (!paragraphs.length && !passed.size) return null;

  const evaluate = async (subset: Paragraph[], edits: Map<number, Map<number, string>>) => {
    const checks = subset.map((p) => check(p, edits.get(p.id) ?? new Map()));
    const clean = checks.filter((c) => c.ok);
    if (clean.length) {
      const reviews = await reviewParagraphs(breedName, clean.map((c) => ({
        id: c.id,
        before: plain(c.before),
        after: plain(c.after),
        ...(c.healthLost.length ? { healthTermsGone: c.healthLost } : {}),
        ...(c.numbersDropped.length ? { numbersGone: c.numbersDropped } : {}),
      })));
      for (const c of clean) {
        c.review = reviews.get(c.id) ?? ['missing review'];
        c.ok = c.review.length === 0;
      }
    }
    return checks;
  };

  const results = new Map<number, Check>(passed);
  if (paragraphs.length) {
    for (const c of await evaluate(paragraphs, await editSentences(breedName, paragraphs, priorProblems))) results.set(c.id, c);
  }

  // Up to two corrective passes on the paragraphs that failed, with the reasons.
  for (let attempt = 0; attempt < 2; attempt++) {
    const failing = [...results.values()].filter((c) => !c.ok);
    if (!failing.length) break;
    const subset = paragraphs.filter((p) => failing.some((c) => c.id === p.id));
    for (const c of await evaluate(subset, await editSentences(breedName, subset, problemsOf(failing)))) results.set(c.id, c);
  }

  // Only paragraphs that passed are applied; failures keep their original text
  // and are listed for a human.
  const checks = [...results.values()].sort((a, b) => a.id - b.id);
  const applied = new Map<number, string>();
  for (const c of checks) if (c.ok) applied.set(c.id, c.after);

  return { proposed: join(parts, applied), checks, affected: checks.length };
}

async function pool<T>(items: T[], size: number, fn: (t: T) => Promise<void>) {
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (next < items.length) await fn(items[next++]); }));
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let breeds: any[] = (await (await fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=0&sort=name`)).json()).docs;
  if (slugArg) breeds = breeds.filter((b) => slugArg.includes(b.slug));
  else if (!doAll) { console.error('pass --slugs=a,b or --all'); process.exit(1); }
  const previous = (slug: string) => {
    const file = path.join(OUT_DIR, `${slug}.json`);
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf-8')) : null;
  };
  breeds = retryHeld
    ? breeds.filter((b) => Object.values<any>(previous(b.slug)?.fields ?? {}).some((f) => f.checks.some((c: Check) => !c.ok)))
    : breeds.filter((b) => force || !previous(b.slug));

  console.log(`[rewrite] ${breeds.length} breed(s), model ${MODEL}`);
  let done = 0;
  const problems: string[] = [];

  await pool(breeds, CONCURRENCY, async (breed) => {
    try {
      const record: Record<string, any> = {
        slug: breed.slug,
        breed: breed.name,
        id: breed.id,
        generated: new Date().toISOString(),
        model: MODEL,
        reviewModel: REVIEW_MODEL,
        status: 'proposed',
        fields: {},
      };
      for (const field of ['article', 'breedHistory'] as const) {
        const html = breed[field];
        if (typeof html !== 'string' || !html) continue;
        const before = retryHeld ? previous(breed.slug)?.fields?.[field] : null;
        if (before && before.original !== html) throw new Error(`${field} changed in the CMS since its proposal; rerun with --force`);
        const passed = new Map<number, Check>((before?.checks ?? []).filter((c: Check) => c.ok).map((c: Check) => [c.id, c]));
        const result = await processField(breed.name, html, passed, before ? problemsOf(before.checks.filter((c: Check) => !c.ok)) : []);
        if (!result) continue;
        const failed = result.checks.filter((c) => !c.ok);
        record.fields[field] = {
          original: html,
          proposed: result.proposed,
          paragraphsAffected: result.affected,
          paragraphsRewritten: result.checks.filter((c) => c.ok).length,
          paragraphsHeldBack: failed.length,
          hitsBefore: findFirstPerson(html).length,
          hitsAfter: findFirstPerson(result.proposed).length,
          numbersDropped: [...new Set(result.checks.flatMap((c) => c.numbersDropped))],
          checks: result.checks,
        };
        if (failed.length) problems.push(`${breed.slug}/${field}: ${failed.length} paragraph(s) held back — ${problemsOf(failed).slice(0, 2).join('; ')}`);
      }
      fs.writeFileSync(path.join(OUT_DIR, `${breed.slug}.json`), JSON.stringify(record, null, 2) + '\n');
      done++;
      process.stdout.write(`  ${done}/${breeds.length} ${breed.slug}\n`);
    } catch (e) {
      problems.push(`${breed.slug}: ${(e as Error).message}`);
    }
  });

  console.log(`[rewrite] ${done} written, ${problems.length} with problems`);
  for (const p of problems) console.log(`   ${p}`);
}

await main();
