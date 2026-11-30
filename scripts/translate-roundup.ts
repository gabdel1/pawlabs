#!/usr/bin/env tsx
/**
 * Translate one published roundup into another language, for a page under
 * /<lang>/<slug>.
 *
 *   npx tsx scripts/translate-roundup.ts --lang=it --slug=<english slug> --to=<translated slug>
 *
 * Why only a handful: Bing's AI Performance report showed Copilot citing the
 * English "best dogs for hot climates" roundup for Italian questions ("razze
 * cani clima caldo"). A page in the reader's language answers those directly.
 * Each translation is chosen by hand from that kind of evidence, not run over
 * the whole catalogue.
 *
 * Output: data/translations/<lang>/<translated slug>.json, committed. The page
 * reads it at build time; nothing is fetched from the CMS for these pages
 * except the breed links. sourceUpdatedAt records which version of the
 * English article was translated, so a later edit to it can be spotted
 * (scripts/check-translated-roundups.ts warns when they differ).
 *
 * The translation is checked before it is written:
 *   - the HTML tag sequence must match the source exactly (same headings and
 *     paragraphs, in the same order);
 *   - every number in the source must appear in the translation (digits are
 *     compared, so "twenty" written out is the translator's call, but 6 must
 *     stay 6);
 *   - nothing may be added: no links, no new tags.
 * A failure writes nothing and says why.
 */

import fs from 'node:fs';
import path from 'node:path';
import { claudeJson, objectSchema, stringField } from '../cms/src/lib/claude';

const envPath = path.resolve(process.cwd(), 'cms/.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

const LANGUAGES: Record<string, { name: string; notes: string }> = {
  it: {
    name: 'Italian',
    notes:
      'Write natural, idiomatic Italian for readers in Italy, in the register of a good Italian pet magazine, using "tu" for the reader. ' +
      'Breed names: use the name Italian owners use (for example "Levriero inglese" for Greyhound is fine, but many breeds keep their English or original name, such as Shiba Inu or Xoloitzcuintli; Cirneco dell’Etna is Italian already). ' +
      'Where the Italian name differs from the English one, give the English name in brackets the first time the breed appears.',
  },
};

const lang = arg('lang');
const slug = arg('slug');
const to = arg('to');
if (!lang || !slug || !to || !LANGUAGES[lang]) {
  console.error('usage: translate-roundup.ts --lang=it --slug=<english slug> --to=<translated slug>');
  process.exit(1);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(to)) throw new Error(`--to must be a lowercase slug, got "${to}"`);

const res = await fetch(`${API}/comparisons?where[slug][equals]=${encodeURIComponent(slug)}&depth=1&limit=1`);
const doc = (await res.json()).docs?.[0];
if (!doc) throw new Error(`no comparison "${slug}"`);
if (doc.status !== 'published') throw new Error(`"${slug}" is ${doc.status}, not published`);

const tagSeq = (html: string) => (html.match(/<\/?[a-z0-9]+/gi) ?? []).map((t) => t.toLowerCase());
const numbers = (html: string) =>
  (html.replace(/<[^>]+>/g, ' ').match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(',', '.')).sort();

const language = LANGUAGES[lang];
const breedNames = (doc.breeds ?? []).map((b: any) => b.name).join(', ');

const { data, usage } = await claudeJson<{
  title: string;
  summary: string;
  metaDescription: string;
  contentHtml: string;
  verdictHtml: string;
  breedNames: { english: string; translated: string }[];
}>({
  system:
    `You translate articles from PawLabs, an English-language dog breed encyclopedia, into ${language.name}. ` +
    'Translate faithfully: keep every claim, ranking and number exactly as in the source, add nothing and leave nothing out. ' +
    'Do not add advice, caveats, links or facts that are not in the English. ' +
    'Keep the HTML structure exactly: the same tags in the same order, only the text between them translated. ' +
    'Numbers written as digits stay as digits. ' +
    language.notes,
  user:
    `Breeds in this article: ${breedNames}.\n\n` +
    `TITLE:\n${doc.title}\n\nSUMMARY:\n${doc.summary ?? ''}\n\nARTICLE HTML:\n${doc.content}\n\nVERDICT HTML:\n${doc.verdict ?? ''}\n\n` +
    `Return the translated title, summary, article HTML and verdict HTML; a meta description of at most 155 characters in ${language.name} that says what the page ranks and for whom; ` +
    'and, for each breed, the name you used in the translation.',
  schema: objectSchema({
    title: stringField(),
    summary: stringField(),
    metaDescription: stringField(),
    contentHtml: stringField(),
    verdictHtml: stringField(),
    breedNames: { type: 'array', items: objectSchema({ english: stringField(), translated: stringField() }) },
  }),
  maxTokens: 32000,
  effort: 'high',
  timeoutMs: 600_000,
});

const problems: string[] = [];
for (const [label, src, out] of [
  ['article', doc.content, data.contentHtml],
  ['verdict', doc.verdict ?? '', data.verdictHtml],
] as const) {
  const a = tagSeq(src).join(' ');
  const b = tagSeq(out).join(' ');
  if (a !== b) problems.push(`${label}: HTML tags differ from the source`);
  const na = numbers(src).join(' ');
  const nb = numbers(out).join(' ');
  if (na !== nb) problems.push(`${label}: numbers differ (source: ${na || 'none'}; translation: ${nb || 'none'})`);
  if (/<a\s|href=/i.test(out)) problems.push(`${label}: translation contains a link`);
}
if (data.metaDescription.length > 160) problems.push(`meta description is ${data.metaDescription.length} characters`);
if (problems.length) {
  console.error(`[translate] not written:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

const out = {
  lang,
  slug: to,
  sourceSlug: slug,
  sourceUpdatedAt: doc.updatedAt,
  translatedAt: new Date().toISOString(),
  breedSlugs: (doc.breeds ?? []).map((b: any) => b.slug),
  breedNames: data.breedNames,
  title: data.title,
  summary: data.summary,
  metaDescription: data.metaDescription,
  contentHtml: data.contentHtml,
  verdictHtml: data.verdictHtml,
};
const file = path.resolve(process.cwd(), `data/translations/${lang}/${to}.json`);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
console.log(`[translate] wrote ${path.relative(process.cwd(), file)} (${usage.inputTokens} in / ${usage.outputTokens} out tokens)`);
