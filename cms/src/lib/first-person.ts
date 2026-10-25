/**
 * Detects first-person experience claims in editorial copy.
 *
 * The breed profiles were drafted with AI assistance and say so on the page.
 * Many of them also said things like "I've watched a Cavalier curl up on a
 * toddler's lap" and "a Cavalier I'm fostering" — invented experience that
 * contradicts the disclosure printed beside it. This module is the single
 * definition of what counts, shared by the scanner, the rewrite tooling, the
 * build check and the generators, so they cannot drift apart.
 *
 * cms/src/lib/first-person.ts is a byte-for-byte copy — the CMS is a separate
 * Next.js project and cannot import from here. `npm run check:first-person`
 * fails if the two differ.
 *
 * What it allows: the editorial "we" when it describes what the site does —
 * "we rate", "we recommend", "we profile". That is the team speaking about its
 * own method, which is true. What it flags: any first-person singular, and the
 * plural only when it claims lived experience ("we've seen", "in our
 * experience"), which the team does not have.
 */

export interface FirstPersonHit {
  match: string;
  /** The sentence it occurred in, for review. */
  sentence: string;
  kind: 'singular' | 'experience';
}

/**
 * First-person singular. `I` is matched case-sensitively and only as a
 * standalone word; Roman-numeral uses ("World War I") are blanked by ALLOWED.
 */
const SINGULAR = [
  /\bI(?:'|’)(?:ve|d|m|ll)\b/g,
  /\bI\b(?![-'’])/g,
  /\b(?:my|mine|myself)\b/gi,
  /\bme\b/gi,
];

/** Plural first person only where it asserts experience the team does not have. */
const EXPERIENCE = [
  /\bwe(?:'|’)ve (?:seen|watched|met|owned|fostered|had|known|lived with|trained|raised|bred|cared for|handled)\b/gi,
  /\bwe (?:once|always) (?:had|saw|owned|watched|met)\b/gi,
  /\bin (?:our|my) (?:own )?experience\b/gi,
  /\b(?:a|one|the) [A-Z][a-z]+(?: [A-Z][a-z]+)* (?:I|we) (?:knew|know|met|owned|fostered|had|trained|raised)\b/g,
  /\b(?:our|my) (?:own )?(?:dog|dogs|puppy|foster|clients?)\b/gi,
];

/**
 * Phrases that contain a flagged word but are not first-person claims about
 * the breed — UI copy and feature names that legitimately appear in content
 * regions. Kept deliberately short; anything added here should be a proper
 * noun or a quoted user question, not a way to silence a real hit.
 */
const ALLOWED = [
  /what breed is my dog/gi,
  /identify my dog/gi,
  // Roman numeral, not a pronoun: "World War I" appears in 17 breed histories.
  /\b(?:World )?Wars? I\b/g,
  // The dog's imagined reply, not the narrator: "as if to say, 'Why should I?'",
  // "a look that says, 'Make me.'" Only short quotes after these lead-ins.
  /\b(?:as if to say|(?:a )?look that says|look at you like)[,:]?\s*['‘“"][^'’”"]{1,40}['’”"]/gi,
  /['‘“"]why should I\?['’”"]/gi,
  /\b(?:Type|Class|Grade|Phase|Part|Group) I\b/g,
];

const stripHtml = (html: string) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#39;|&#x27;|&rsquo;/g, '’')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function sentenceAround(text: string, index: number): string {
  const dot = text.lastIndexOf('. ', index);
  const start = Math.max(dot === -1 ? 0 : dot + 2, index - 220);
  const endDot = text.indexOf('. ', index);
  const end = endDot === -1 ? Math.min(text.length, index + 220) : Math.min(endDot + 1, index + 260);
  return text.slice(start, end).trim();
}

export function findFirstPerson(input: string, { isHtml = true } = {}): FirstPersonHit[] {
  let text = isHtml ? stripHtml(input) : input.replace(/\s+/g, ' ');
  for (const allowed of ALLOWED) text = text.replace(allowed, (m) => ' '.repeat(m.length));

  const hits: FirstPersonHit[] = [];
  const seen = new Set<number>();

  const scan = (patterns: RegExp[], kind: FirstPersonHit['kind']) => {
    for (const pattern of patterns) {
      for (const m of text.matchAll(new RegExp(pattern.source, pattern.flags))) {
        if (m.index === undefined || seen.has(m.index)) continue;
        seen.add(m.index);
        hits.push({ match: m[0], sentence: sentenceAround(text, m.index), kind });
      }
    }
  };

  scan(SINGULAR, 'singular');
  scan(EXPERIENCE, 'experience');
  return hits;
}

/**
 * Throws if any of the given fields contains first-person experience. For the
 * generators: an article that claims experience is rejected rather than saved.
 */
export function assertNoFirstPerson(fields: Record<string, unknown>): void {
  const found: string[] = [];
  for (const [name, value] of Object.entries(fields)) {
    if (typeof value !== 'string' || !value) continue;
    for (const hit of findFirstPerson(value).slice(0, 3)) found.push(`${name}: “${hit.sentence.slice(0, 120)}”`);
  }
  if (found.length) {
    throw new Error(`Generated text claims first-person experience, rejected:\n  ${found.join('\n  ')}`);
  }
}
