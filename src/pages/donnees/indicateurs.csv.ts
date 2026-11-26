import ind from '../../data/indicateurs.json';
import comp from '../../data/comparaisons.json';
import { toCSV, csvResponse } from '../../lib/csv';
export const GET = () => {
  const rows: Record<string, unknown>[] = [];
  for (const i of ind as any[]) for (const s of i.series) rows.push({ jeu: 'indicateurs', id: i.id, titre: i.titre, unite: i.unite, label: s.label, valeur: s.valeur ?? (s.valeurs ? s.valeurs.join('|') : ''), sources: i.sources });
  for (const c of comp as any[]) for (const s of c.series) rows.push({ jeu: 'comparaisons', id: c.id, titre: c.titre, unite: c.unite, label: s.label, valeur: s.valeur, sources: c.sources });
  return csvResponse(toCSV(rows));
};
