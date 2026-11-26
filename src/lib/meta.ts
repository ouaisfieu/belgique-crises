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

export const MAJ = '26 novembre 2026';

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
