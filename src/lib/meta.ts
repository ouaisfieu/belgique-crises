export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => `${BASE}/${p.replace(/^\//, '')}`;

export const AXES = {
  institutions: { label: 'Institutions et intégrité', court: 'Institutions', n: 'I' },
  finances: { label: 'Finances publiques et fiscalité', court: 'Finances', n: 'II' },
  'etat-de-droit': { label: 'État de droit', court: 'État de droit', n: 'III' },
  securite: { label: 'Sécurité et fonctions régaliennes', court: 'Sécurité', n: 'IV' },
  social: { label: 'Cohésion sociale et réformes', court: 'Social', n: 'V' },
  'environnement-international': { label: 'Environnement, mémoire et international', court: 'Environnement & monde', n: 'VI' },
} as const;

export const STATUTS = {
  aggravation: { label: 'En aggravation', desc: 'La situation s’est détériorée sur la période récente.' },
  persistance: { label: 'Persistant', desc: 'Le problème est documenté de longue date et sans amélioration nette.' },
  'amelioration-partielle': { label: 'Amélioration partielle', desc: 'Des progrès mesurables, insuffisants à ce stade.' },
  'en-suspens': { label: 'En suspens', desc: 'L’issue dépend de décisions politiques ou judiciaires en cours.' },
} as const;

export const REGISTRES = {
  juridique: { label: 'Violation constatée en justice', court: 'Juridique', desc: 'Manquements établis par une juridiction nationale ou internationale.' },
  controle: { label: 'Constat d’un organe de contrôle', court: 'Contrôle', desc: 'Inefficiences documentées par des organes indépendants : BNB, Cour des comptes, OCDE, GRECO, GAFI…' },
  politique: { label: 'Critique politique ou sociale', court: 'Politique', desc: 'Griefs portés par des partis, syndicats, patronat ou ONG, parfois contradictoires entre eux.' },
} as const;

export const MAJ = '27 novembre 2026';

export function formatDate(iso: string, precision: string = 'jour') {
  const d = new Date(iso + 'T12:00:00Z');
  if (precision === 'annee') return String(d.getUTCFullYear());
  if (precision === 'mois') return d.toLocaleDateString('fr-BE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function refsIn(body: string): number[] {
  const set = new Set<number>();
  for (const m of body.matchAll(/\[(\d{1,3}(?:\s*,\s*\d{1,3})*)\](?!\()/g)) {
    m[1].split(',').forEach((x) => set.add(parseInt(x.trim(), 10)));
  }
  return [...set].sort((a, b) => a - b);
}

export function readingTime(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}

export const TYPES = {
  juridiction: { label: 'Décision de justice', court: 'Justice', color: 'var(--accent)', rang: 1 },
  international: { label: 'Organisation internationale', court: 'International', color: '#7a3e9d', rang: 2 },
  institution: { label: 'Institution publique', court: 'Institution', color: 'var(--blue)', rang: 3 },
  recherche: { label: 'Recherche scientifique', court: 'Recherche', color: 'var(--green)', rang: 4 },
  presse: { label: 'Presse', court: 'Presse', color: 'var(--muted)', rang: 5 },
  'societe-civile': { label: 'ONG et société civile', court: 'Société civile', color: 'var(--amber)', rang: 6 },
  acteur: { label: 'Parti, syndicat, patronat', court: 'Acteur engagé', color: '#b5651d', rang: 7 },
  encyclopedie: { label: 'Encyclopédie', court: 'Encyclopédie', color: '#999', rang: 8 },
  compagnon: { label: 'Projet compagnon', court: 'Compagnon', color: '#bbb', rang: 9 },
} as const;

export function formatBiblio(b: any): string {
  const auteurs = b.auteurs.join(', ') + (b.role ? ` (${b.role})` : '');
  const t = b.type === 'article' || b.type === 'chapitre' ? `« ${b.titre} »` : `<em>${b.titre}</em>`;
  let s = `${auteurs} (${b.annee}). ${t}`;
  if (b.type === 'chapitre') s += `, dans ${b.directeurs ? b.directeurs.join(', ') + ' (dir.), ' : ''}<em>${b.conteneur}</em>`;
  else if (b.conteneur && b.type === 'article') s += `, <em>${b.conteneur}</em>`;
  else if (b.conteneur) s += `, ${b.conteneur}`;
  if (b.volume) s += `, vol. ${b.volume}`;
  if (b.numero) s += `, n° ${b.numero}`;
  if (b.pages) s += `, p. ${b.pages}`;
  if (b.edition) s += `, ${b.edition}`;
  const pub = [b.lieu, b.editeur].filter(Boolean).join(' : ');
  if (pub && b.type !== 'article') s += `. ${pub}`;
  s += '.';
  return s;
}

export function biblioLink(b: any): string | null {
  return b.doi ? `https://doi.org/${b.doi}` : b.url ?? null;
}

export function shortAuthors(b: any) {
  const fam = b.auteurs.map((a: string) => a.split(',')[0].trim());
  if (fam.length === 1) return fam[0];
  if (fam.length === 2) return `${fam[0]} et ${fam[1]}`;
  return `${fam[0]} et al.`;
}
