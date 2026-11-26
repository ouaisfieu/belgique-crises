import sources from '../data/sources.json';
import bib from '../data/bibliographie.json';
import { TYPES, shortAuthors } from '../lib/meta';

export function GET() {
  const s = Object.fromEntries(
    sources.map((x) => [x.id, { t: x.title, u: x.url, y: TYPES[x.type as keyof typeof TYPES]?.label ?? '' }]),
  );
  const b = Object.fromEntries(
    bib.map((x) => [x.id, { t: x.titre, a: shortAuthors(x), y: String(x.annee), n: x.note }]),
  );
  return new Response(JSON.stringify({ s, b }), { headers: { 'Content-Type': 'application/json' } });
}
