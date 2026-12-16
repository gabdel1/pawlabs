/**
 * Lists each breed page's photo for the image sitemap.
 *
 * Google Images sends visitors straight to the photo files under /media,
 * so they never see the breed page. Listing each photo against the page
 * it belongs to tells Google which page to send them to instead.
 *
 * Output: data/sitemap-images.json, { "/breeds/<slug>": [{ url }] }.
 * astro.config.mjs reads it when writing the sitemap. Generated on every
 * build, so it is not committed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { withoutRetired } from '../src/lib/retired';

const API = process.env.PAYLOAD_API_URL || 'http://127.0.0.1:3000/api';
const SITE = 'https://pawlabs.org';
const OUT = path.resolve(process.cwd(), 'data/sitemap-images.json');

/** Same path rule as getMediaUrl() in src/lib/payload.ts, which needs Astro to import. */
function mediaPath(media: unknown): string | null {
  if (!media || typeof media !== 'object') return null;
  const m = media as { url?: string; filename?: string };
  const filename = m.filename || m.url?.split('/').pop();
  return filename ? `/media/${encodeURIComponent(filename)}` : null;
}

async function main() {
  const res = await fetch(`${API}/breeds?where[status][equals]=published&limit=500&depth=1`, {
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`breeds request failed: ${res.status}`);
  const { docs } = (await res.json()) as { docs: { slug: string; name: string; image?: unknown }[] };

  const out: Record<string, { url: string }[]> = {};
  for (const b of withoutRetired(docs)) {
    const src = mediaPath(b.image);
    if (!src) continue;
    out[`/breeds/${b.slug}`] = [{ url: SITE + src }];
  }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log(`[sitemap-images] ${Object.keys(out).length} breed pages with a photo`);
}

main().catch((err) => {
  console.error('[sitemap-images]', err);
  process.exit(1);
});
