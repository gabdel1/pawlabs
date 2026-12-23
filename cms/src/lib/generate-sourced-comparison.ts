/**
 * Writes a head-to-head (or three-way) comparison from the breeds' sourced
 * profiles, and nothing else.
 *
 * The older writer (generate-comparison.ts) gave the model breed names and
 * 1–10 ratings and let it write from memory. That produced fluent pages with
 * no sources, invented detail, and scores out of 10, which is what AdSense
 * turned down as low-value content. In December 2026 every comparison was
 * rewritten by hand from the profiles; this file is that process automated:
 *
 *   1. Each breed's material is its published profile article (which ends in
 *      a Sources list), its size and lifespan fields, and its FAQ answers.
 *   2. The model is told to use those facts only, with figures and units
 *      exactly as given, and to end with a Sources section built from the
 *      profiles' own source links.
 *   3. The draft is checked in code before anything is saved: every number
 *      must appear in the material, every link must be a known breed page or
 *      a URL from the material, there must be a Sources section, and no
 *      first-person claims. One retry with the problems listed; after that it
 *      throws, and the daily job publishes nothing and emails the failure.
 */
import fs from 'node:fs'
import path from 'node:path'
import { assertNoFirstPerson } from './first-person'
import { claudeJson } from './claude'
import { ARTICLE_SCHEMA, type GeneratedComparisonGuide } from './generate-comparison'

export interface SourcedBreed {
  name: string
  slug: string
  breedGroup?: string | null
  size?: string | null
  heightMin?: number | null
  heightMax?: number | null
  weightMin?: number | null
  weightMax?: number | null
  lifeExpectancyMin?: number | null
  lifeExpectancyMax?: number | null
  /** The profile article as stored: HTML ending in a Sources section. */
  article?: string | null
}

/** Where the site keeps per-breed FAQ answers. The CMS runs from /srv/pet/cms. */
const FAQ_DIR = process.env.PAWLABS_FAQ_DIR || path.resolve(process.cwd(), '../src/data/faqs')

const decodeEntities = (s: string) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')

/** Profile HTML as readable text, keeping link targets so sources can be cited. */
function articleText(html: string): string {
  let t = html
    .replace(/<h[23][^>]*>/g, '\n== ')
    .replace(/<\/h[23]>/g, '\n')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, '$2 [$1]')
    .replace(/<[^>]+>/g, '')
  t = decodeEntities(t)
  return t.replace(/\n\s*\n+/g, '\n').trim()
}

function faqText(slug: string): string {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(FAQ_DIR, `${slug}.json`), 'utf8'))
    const lines: string[] = []
    if (raw.quick) lines.push(`Quick facts: ${typeof raw.quick === 'string' ? raw.quick : JSON.stringify(raw.quick)}`)
    for (const [key, value] of Object.entries(raw.answers ?? {})) lines.push(`- ${key}: ${String(value)}`)
    return lines.join('\n')
  } catch {
    return ''
  }
}

const range = (min?: number | null, max?: number | null, unit = '') =>
  min == null && max == null ? 'not given'
    : min == null ? `up to ${max}${unit}`
    : max == null ? `${min}${unit} and up`
    : min === max ? `${min}${unit}` : `${min}–${max}${unit}`

/** Everything the model may use about one breed, as one block of text. */
export function breedMaterial(b: SourcedBreed): string {
  return [
    `######## ${b.name} (profile: /breeds/${b.slug})`,
    `Group: ${b.breedGroup ?? 'not given'}; size class: ${b.size ?? 'not given'}`,
    `Height: ${range(b.heightMin, b.heightMax, ' in')}; weight: ${range(b.weightMin, b.weightMax, ' lb')}; life expectancy: ${range(b.lifeExpectancyMin, b.lifeExpectancyMax, ' years')}`,
    '',
    'PROFILE ARTICLE:',
    articleText(b.article ?? ''),
    '',
    'FAQ ANSWERS:',
    faqText(b.slug) || '(none)',
  ].join('\n')
}

const SYSTEM_PROMPT = `You write breed comparison pages for PawLabs, an independent dog breed encyclopedia whose pages are built only from named sources. You are given the full research profile of each breed. Your page helps someone choose between the breeds.

THE ONE RULE: every fact on the page must come from the profiles you are given. Do not add anything from your own knowledge: no figures, health conditions, history, origins, behaviours, coat details, costs or claims that the profiles do not state. If the profiles say nothing about a topic for one of the breeds, leave that breed out of the topic, or leave the topic out. Never fill a gap. Readers do not see the profiles as you do, so never write about them outside the Sources section (no "its profile does not cover cats").

FIGURES
- Copy every figure exactly as the profiles give it, in the same units (inches, pounds, years, percentages). Do not convert units, round, average, add up or work out differences. "17–23 inches" stays "17–23 inches"; never add centimetres or kilograms.
- Never quote scores or ratings of any kind (no "8/10", no "4 out of 5", no "rated highly"). The page already shows a trait table.
- Write small counts as words ("two breeds", "three times a week") unless the profile gives the digit.

VOICE
- Plain, direct British-neutral English, second person ("you will need to..."). Opinions are fine when the facts support them.
- Never claim first-hand experience: no "I", "we've seen", "in my experience", "owners tell us".
- Do not use any phrase on the BANNED PHRASES list in the request.

STRUCTURE (raw HTML: <h2>, <h3>, <p>, <ul>, <li>, <strong>, <a>)
- Start with <h2>The short answer</h2>: one or two paragraphs naming the main differences.
- Then sections, with your own short headings, on the topics where the profiles give something to compare. Typically: children and family life, exercise, training, coat, shedding and grooming, other pets, barking, guarding or time alone, the kind of home that suits each, size, health and lifespan. Leave out any topic the profiles do not support.
- The first time each breed is named in the content, link it to its profile: <a href="/breeds/SLUG">Name</a>. Do not link to any other page on the site.
- End the content with <h2>Sources</h2>, then this paragraph: "Every figure here comes from the [linked breed names] profiles, which list their sources in full. The main ones:" followed by a <ul> of the most important source links copied exactly from the profiles' Sources sections (usually 4–8 items, grouped by organisation where that reads better). Only use URLs that appear in the profiles.
- Content length: 900–1,500 words.

OTHER FIELDS
- title: "<Breed A> vs <Breed B>" (or the three names for a three-way). Nothing else.
- summary: one sentence of at most 200 characters for search results, plain text, naming the key difference.
- verdict: 2–3 short HTML paragraphs, each starting "Choose the <breed> if ...", built only from facts already on the page.
- slug: "<slug-a>-vs-<slug-b>-comparison".`

function buildPrompt(breeds: SourcedBreed[], bannedPhrases: string[], problems: string[]): string {
  const parts = [
    `Compare these ${breeds.length} breeds: ${breeds.map((b) => b.name).join(' vs ')}.`,
    '',
    'PROFILES (your only source of facts):',
    '',
    ...breeds.map(breedMaterial).flatMap((m) => [m, '']),
    'BANNED PHRASES:',
    ...bannedPhrases.map((p) => `  - "${p}"`),
  ]
  if (problems.length) {
    parts.push(
      '',
      'A previous draft of this page was rejected by the fact check for these reasons. Fix every one; when a figure is not in the profiles, leave it out:',
      ...problems.map((p) => `  - ${p}`),
    )
  }
  return parts.join('\n')
}

const plain = (html: string) => decodeEntities(html.replace(/<[^>]+>/g, ' '))
const numbersIn = (text: string) => text.replace(/(\d),(\d{3})/g, '$1$2').match(/\d+(?:\.\d+)?/g) ?? []

/** Problems that stop a draft being published. Empty means it passed. */
export function checkDraft(
  draft: GeneratedComparisonGuide,
  breeds: SourcedBreed[],
  knownBreedSlugs: Set<string>,
): string[] {
  const problems: string[] = []
  const material = breeds.map(breedMaterial).join('\n')

  // 1. Numbers: every figure must appear in the material (or be part of a breed name).
  const allowed = new Set(numbersIn(material))
  const text = [draft.title, draft.summary, plain(draft.content), plain(draft.verdict)].join(' ')
  const unknown = [...new Set(numbersIn(text).filter((n) => !allowed.has(n)))]
  if (unknown.length) problems.push(`figures not found in the profiles: ${unknown.join(', ')}`)

  // 2. Links: breed profiles that exist, or URLs taken from the profiles.
  const materialUrls = new Set(material.match(/https?:\/\/[^\s\]]+/g) ?? [])
  const hrefs = [...(draft.content + draft.verdict).matchAll(/href="([^"]+)"/g)].map((m) => m[1])
  for (const href of new Set(hrefs)) {
    const breedPage = href.match(/^\/breeds\/([a-z0-9-]+)\/?$/)
    if (breedPage ? !knownBreedSlugs.has(breedPage[1]) : !materialUrls.has(href)) {
      problems.push(`link not allowed (not a breed profile or a source from the profiles): ${href}`)
    }
  }

  // 3. A Sources section with real sources in it.
  const sourcesAt = draft.content.search(/<h2[^>]*>\s*Sources\s*<\/h2>/i)
  const external = sourcesAt < 0 ? 0 : (draft.content.slice(sourcesAt).match(/href="https?:/g) ?? []).length
  if (sourcesAt < 0) problems.push('the content has no <h2>Sources</h2> section')
  else if (external < 2) problems.push('the Sources section lists fewer than two source links')

  // 4. No scores out of 10 or 5 slipped in.
  if (/\b\d+(?:\.\d+)?\s*(?:\/|out of)\s*(?:10|5)\b/i.test(text)) problems.push('the page quotes a score or rating')

  // 5. No talk about the source material outside the Sources section.
  const body = plain((sourcesAt < 0 ? draft.content : draft.content.slice(0, sourcesAt)) + ' ' + draft.verdict)
  const aboutProfile = body.match(/[^.]*\bprofiles?(?:'s|')?\b[^.]*\b(?:cover|mention|say|says|state|evidence)\b[^.]*\.|\bprofiles' evidence\b/i)
  if (aboutProfile) problems.push(`the page talks about the profiles instead of the dogs: "${aboutProfile[0].trim().slice(0, 160)}"`)

  // 6. Long enough to be worth a page.
  const words = plain(draft.content).split(/\s+/).filter(Boolean).length
  if (words < 700) problems.push(`the content is only ${words} words`)

  return problems
}

export async function generateSourcedComparison(
  breeds: SourcedBreed[],
  knownBreedSlugs: Set<string>,
  bannedPhrases: string[] = [],
): Promise<GeneratedComparisonGuide & { attempts: number }> {
  const missing = breeds.filter((b) => !b.article || !/Sources/i.test(b.article))
  if (missing.length) {
    throw new Error(`No sourced profile to write from for: ${missing.map((b) => b.name).join(', ')}`)
  }

  let problems: string[] = []
  for (let attempt = 1; attempt <= 2; attempt++) {
    const { data } = await claudeJson<GeneratedComparisonGuide>({
      system: SYSTEM_PROMPT,
      user: buildPrompt(breeds, bannedPhrases, problems),
      schema: ARTICLE_SCHEMA,
      maxTokens: 32_000,
      effort: 'high',
      timeoutMs: 300_000,
    })
    for (const field of ['title', 'summary', 'content', 'verdict'] as const) {
      if (!data[field]?.trim()) throw new Error(`Claude returned an empty "${field}"`)
    }
    assertNoFirstPerson({ title: data.title, summary: data.summary, content: data.content, verdict: data.verdict })

    problems = checkDraft(data, breeds, knownBreedSlugs)
    if (problems.length === 0) {
      // The slug is ours, not the model's.
      data.slug = `${breeds.map((b) => b.slug).join('-vs-')}-comparison`
      return { ...data, attempts: attempt }
    }
  }
  throw new Error(`Sourced comparison failed the fact check twice: ${problems.join('; ')}`)
}
