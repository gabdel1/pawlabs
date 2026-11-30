/**
 * Small, safe fixes to article HTML from the CMS, applied when it is rendered.
 *
 * The roundup writer was asked to open with "an <h2> and two or three <p>
 * paragraphs". In 21 published roundups it put the whole opening paragraph
 * inside the <h2> instead — headings of 170 to 900 characters, on pages that
 * include the ones Microsoft Copilot cites most. A heading that long is not a
 * heading to a reader, a screen reader or a search engine. Rather than edit 21
 * records, a heading over HEADING_MAX characters is rendered as a paragraph.
 * The stored HTML is untouched.
 */

const HEADING_MAX = 160;

export function demoteParagraphHeadings(html: string | null | undefined): string {
  if (!html) return '';
  return html.replace(/<h2>([\s\S]*?)<\/h2>/g, (whole, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    return text.length > HEADING_MAX ? `<p>${inner}</p>` : whole;
  });
}
