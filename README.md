# Belgique, état des crises

Observatoire documenté des défaillances de l'État belge : 16 dossiers, 160+ sources publiques numérotées, une chronologie, des indicateurs et la position des pouvoirs publics pour chaque dossier.

**Site :** https://ouaisfieu.github.io/belgique-crises/

## Principe

Chaque critique est classée dans l'un de trois registres, jamais confondus :

1. **Juridique** : violation constatée par une juridiction (CEDH, Cour constitutionnelle, cours d'appel…)
2. **Contrôle** : constat d'un organe indépendant (BNB, Cour des comptes, OCDE, GRECO, GAFI, CPT…)
3. **Politique** : critique portée par des partis, syndicats, patronat ou ONG

## Structure

```
src/
  content/dossiers/*.md   ← les 16 dossiers (Markdown + frontmatter)
  data/sources.json       ← liste numérotée des sources
  data/chronologie.json   ← jalons datés
  data/indicateurs.json   ← séries chiffrées (graphiques SVG générés au build)
  pages/                  ← pages Astro
```

Pour citer une source dans un dossier, écrivez son numéro entre crochets : `[12]` ou `[12, 13]`. Le lien vers `/sources/#s12` est créé automatiquement (`src/lib/remark-refs.mjs`).

## Développement

```bash
npm install
npm run dev      # http://localhost:4321/belgique-crises/
npm run build    # build statique + index de recherche Pagefind
```

Le déploiement sur GitHub Pages se fait automatiquement à chaque push sur `main` (`.github/workflows/deploy.yml`).

## Licence

Textes : CC BY-SA 4.0. Code : libre.
