/** A CMS breed as the side-by-side panel wants it. Build time only: it checks which photo sizes exist on disk. */
import { getMediaUrl, SIZE_LABELS, type Breed, type Media } from './payload';
import { responsiveImg, variantUrl } from './responsive-image';
import { formatRange } from './range';
import ukLifespans from '../data/uk-lifespans.json';
import type { FaceoffBreed } from './faceoff';

/** One smaller copy of a breed's photo where there is one, for places a srcset does not fit. */
export function breedPhoto(breed: Breed, width: 160 | 320 | 640): string | null {
  const url = getMediaUrl(breed.image as Media);
  if (!url) return null;
  return responsiveImg(url, '').srcset ? variantUrl(url, width) : url;
}

export const faceoffBreed = (breed: Breed): FaceoffBreed => ({
  name: breed.name,
  slug: breed.slug,
  image: breedPhoto(breed, 640),
  size: breed.size ? SIZE_LABELS[breed.size] ?? breed.size : null,
  weight: formatRange(breed.weightMin, breed.weightMax, ' lb'),
  lifespan: formatRange(breed.lifeExpectancyMin, breed.lifeExpectancyMax, ' years'),
  weightRange: [breed.weightMin ?? null, breed.weightMax ?? null],
  lifeRange: [breed.lifeExpectancyMin ?? null, breed.lifeExpectancyMax ?? null],
  studyLife: (ukLifespans.medians as Record<string, number>)[breed.slug] ?? null,
  traits: breed.traits,
});
