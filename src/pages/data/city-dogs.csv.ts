/** /data/city-dogs.csv: the counts behind the Zurich and New York guide, as public/data/count-city-dogs.py writes them. */
import type { APIRoute } from 'astro';
import data from '../../data/city-dogs.json';

const row = (name: string, zurich: number[], newYork: number) => [/,/.test(name) ? `"${name}"` : name, ...zurich, newYork].join(',');

export const GET: APIRoute = () =>
  new Response(
    [
      ['breed', ...data.years.map((y) => `zurich_${y}`), `new_york_${data.newYork.year}`].join(','),
      row('All dogs', data.zurich.total, data.newYork.total),
      row('Poodle crosses', data.zurich.poodleCrosses, data.newYork.poodleCrosses),
      ...data.breeds.map((b) => row(b.name, b.zurich, b.newYork)),
    ].join('\n') + '\n',
    { headers: { 'Content-Type': 'text/csv; charset=utf-8' } },
  );
