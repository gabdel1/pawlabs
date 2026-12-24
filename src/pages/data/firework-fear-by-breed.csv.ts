/**
 * /data/firework-fear-by-breed.csv: the table on
 * /guides/dogs-scared-of-fireworks-by-breed as a file, from the same JSON.
 */
import type { APIRoute } from 'astro';
import data from '../../data/firework-fear.json';

const cell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

export const GET: APIRoute = () => {
  const rows = [
    ['breed', 'dogs_surveyed', 'often_afraid', 'percent_often_afraid', 'range_low_percent', 'range_high_percent', 'against_average'],
    ...data.breeds.map((b) => [b.name, b.dogs, b.often, b.pct.toFixed(1), b.low, b.high, b.mark]),
  ];
  return new Response(rows.map((r) => r.map(cell).join(',')).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
};
