/**
 * /data/breed-trait-scores.csv — every published breed's 14 trait scores.
 *
 * Generated at build from the same records as the profile pages, so the file
 * and the site always agree. Linked from /data/breed-trait-rankings.
 */
import type { APIRoute } from 'astro';
import { getBreeds } from '../../lib/payload';
import { assertFullDataset, scoresCsv } from '../../lib/trait-rankings';

export const GET: APIRoute = async () => {
  const breeds = await getBreeds();
  assertFullDataset(breeds);
  return new Response(scoresCsv(breeds), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
};
