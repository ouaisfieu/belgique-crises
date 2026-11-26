import { getCollection } from 'astro:content';
export async function GET() {
  const d = (await getCollection('dossiers')).sort((a, b) => a.data.ordre - b.data.ordre);
  const out = d.map((x) => ({ id: x.id, ...x.data, maj: x.data.maj.toISOString().slice(0, 10), texte: x.body }));
  return new Response(JSON.stringify(out, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
