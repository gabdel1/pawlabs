#!/usr/bin/env tsx
/**
 * Write smaller WebP copies of every photo in public/media.
 *
 * Output: public/media-r/<width>/<original filename>.webp for each width in
 * VARIANT_WIDTHS — generated, not committed. Runs in prebuild straight after
 * sync-media, so a photo added in the CMS has its variants in the same build.
 *
 * Every photo gets every width, even when the original is narrower (it is
 * then copied at its own size, never enlarged). A missing width would be a
 * broken image wherever a srcset names it; a slightly soft one is not.
 *
 * A variant is rewritten only when its source is newer. Variants whose source
 * has gone are removed.
 */

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { VARIANT_WIDTHS } from '../src/lib/responsive-image';

const ROOT = path.resolve(import.meta.dirname, '..');
const MEDIA_DIR = path.join(ROOT, 'public', 'media');
const OUT_DIR = path.join(ROOT, 'public', 'media-r');
const RASTER = /\.(jpe?g|png|webp|avif)$/i;
const force = process.argv.includes('--force');

async function main() {
  if (!fs.existsSync(MEDIA_DIR)) {
    console.log('[media-variants] no public/media directory — nothing to do');
    return;
  }
  const sources = fs.readdirSync(MEDIA_DIR).filter((f) => RASTER.test(f));
  for (const w of VARIANT_WIDTHS) fs.mkdirSync(path.join(OUT_DIR, String(w)), { recursive: true });

  let written = 0;
  let current = 0;
  const failed: string[] = [];
  for (const file of sources) {
    const source = path.join(MEDIA_DIR, file);
    const sourceTime = fs.statSync(source).mtimeMs;
    for (const w of VARIANT_WIDTHS) {
      const out = path.join(OUT_DIR, String(w), `${file}.webp`);
      if (!force && fs.existsSync(out) && fs.statSync(out).mtimeMs >= sourceTime) {
        current++;
        continue;
      }
      try {
        // Write beside the target and rename, so an interrupted run never
        // leaves a truncated file that looks up to date.
        const tmp = `${out}.tmp`;
        await sharp(source).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(tmp);
        fs.renameSync(tmp, out);
        written++;
      } catch (e) {
        failed.push(`${file} @${w}: ${e instanceof Error ? e.message : e}`);
      }
    }
  }

  let removed = 0;
  const wanted = new Set(sources.map((f) => `${f}.webp`));
  for (const w of VARIANT_WIDTHS) {
    const dir = path.join(OUT_DIR, String(w));
    for (const f of fs.readdirSync(dir)) {
      if (!wanted.has(f)) {
        fs.rmSync(path.join(dir, f));
        removed++;
      }
    }
  }

  console.log(
    `[media-variants] ${written} written, ${current} up to date, ${removed} removed ` +
      `(${sources.length} photos x ${VARIANT_WIDTHS.length} widths)` +
      (failed.length ? `, ${failed.length} failed` : ''),
  );
  for (const f of failed.slice(0, 10)) console.warn(`[media-variants]   ${f}`);
}

main().catch((e) => {
  console.error('[media-variants] failed:', e);
  process.exit(1);
});
