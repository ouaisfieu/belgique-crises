import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import chrono from '../data/chronologie.json';

export async function GET(context: any) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const dossiers = await getCollection('dossiers');
  const items = [
    ...dossiers.map((d) => ({ title: `Dossier : ${d.data.titre}`, description: d.data.chapeau, pubDate: d.data.maj, link: `${base}/dossiers/${d.id}/` })),
    ...chrono
      .filter((e) => e.date >= '2025-01-01' && e.date <= '2026-11-26')
      .map((e) => ({ title: e.titre, description: e.texte, pubDate: new Date(e.date + 'T12:00:00Z'), link: `${base}/dossiers/${e.dossier}/#jalon-${e.date}` })),
  ].sort((a, b) => +b.pubDate - +a.pubDate);
  return rss({
    title: 'Belgique, état des crises',
    description: "Observatoire documenté des défaillances de l'État belge : dossiers et jalons.",
    site: context.site + base.slice(1) + '/',
    items,
    customData: '<language>fr-be</language>',
  });
}
