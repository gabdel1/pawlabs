/** The game's dogs, for the single question on breed and comparison pages. */
import type { APIRoute } from 'astro';
import game from '../../data/guess-the-breed.json';
import { getBreeds } from '../../lib/payload';

export const GET: APIRoute = async () => {
  const names = Object.fromEntries((await getBreeds()).map((b) => [b.slug, b.name]));
  const dogs = game.dogs.map((d) => ({ s: d.slug, i: d.image, w: d.width, h: d.height, q: d.hint, f: d.fact, c: d.lookalikes }));
  const used = new Set(dogs.flatMap((d) => [d.s, ...d.c]));
  return new Response(JSON.stringify({ dogs, names: Object.fromEntries([...used].map((s) => [s, names[s]])) }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
