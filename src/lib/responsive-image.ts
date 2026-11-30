/**
 * Smaller WebP copies of CMS photos, and the srcset that points at them.
 *
 * Breed photos are 2048x2048 JPEGs of 350-650 KB. The profile hero shows one
 * at about 440 px, the /breeds grid shows 201 of them at about 290 px, and the
 * avatar lists show them at 48 px, so every one of those was downloading the
 * full file. scripts/generate-media-variants.ts writes each photo at the
 * widths below to public/media-r/<width>/<filename>.webp, and this builds the
 * srcset for an <img>.
 *
 * `src` stays the original file: it is the URL Google Images has indexed and
 * the fallback for anything that ignores srcset.
 */

import fs from 'node:fs';
import path from 'node:path';

export const VARIANT_WIDTHS = [160, 320, 640, 1024] as const;

const VARIANT_ROOT = path.join(process.cwd(), 'public', 'media-r');

let available: Set<string> | null = null;

/** Filenames that have a full set of variants on disk, read once per build. */
function variantFiles(): Set<string> {
  if (available) return available;
  const perWidth = VARIANT_WIDTHS.map((w) => {
    try {
      return new Set(fs.readdirSync(path.join(VARIANT_ROOT, String(w))));
    } catch {
      return new Set<string>();
    }
  });
  available = new Set([...perWidth[0]].filter((f) => perWidth.every((set) => set.has(f))));
  return available;
}

export const variantUrl = (mediaUrl: string, width: number) =>
  `${mediaUrl.replace(/^\/media\//, `/media-r/${width}/`)}.webp`;

export interface ResponsiveImg {
  src: string;
  srcset?: string;
  sizes?: string;
  decoding: 'async';
}

/**
 * Attributes to spread onto an <img>.
 *
 * @param mediaUrl  /media/<filename> as returned by getMediaUrl
 * @param sizes     the width the image is shown at, as a `sizes` value
 * @param fullWidth pixel width of the original, to offer it as the largest
 *                  candidate where the image is shown wider than 1024 px
 */
export function responsiveImg(mediaUrl: string, sizes: string, fullWidth?: number | null): ResponsiveImg {
  const match = mediaUrl.match(/^\/media\/([^/]+)$/);
  if (!match) return { src: mediaUrl, decoding: 'async' };
  const file = `${decodeURIComponent(match[1])}.webp`;
  if (!variantFiles().has(file)) return { src: mediaUrl, decoding: 'async' };
  const candidates = VARIANT_WIDTHS.map((w) => `${variantUrl(mediaUrl, w)} ${w}w`);
  if (fullWidth && fullWidth > VARIANT_WIDTHS[VARIANT_WIDTHS.length - 1]) candidates.push(`${mediaUrl} ${fullWidth}w`);
  return { src: mediaUrl, srcset: candidates.join(', '), sizes, decoding: 'async' };
}
