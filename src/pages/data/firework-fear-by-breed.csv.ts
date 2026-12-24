/** /data/firework-fear-by-breed.csv: the table on the guide as a file, from the same JSON. */
import type { APIRoute } from 'astro';
import data from '../../data/firework-fear.json';
import { fearCsv } from '../../lib/noise-cards';

export const GET: APIRoute = () =>
  new Response(fearCsv(data.breeds), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
