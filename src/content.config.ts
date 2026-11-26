import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const dossiers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dossiers' }),
  schema: z.object({
    titre: z.string(),
    axe: z.enum([
      'institutions',
      'finances',
      'etat-de-droit',
      'securite',
      'social',
      'environnement-international',
    ]),
    ordre: z.number(),
    chapeau: z.string(),
    statut: z.enum(['aggravation', 'persistance', 'amelioration-partielle', 'en-suspens']),
    registres: z.array(z.enum(['juridique', 'controle', 'politique'])),
    chiffre: z.object({
      valeur: z.string(),
      legende: z.string(),
      source: z.number(),
    }),
    verdicts: z
      .array(
        z.object({
          instance: z.string(),
          date: z.string(),
          constat: z.string(),
          source: z.number(),
        }),
      )
      .default([]),
    reponse: z.string(),
    surveiller: z.array(z.string()).default([]),
    essentiel: z.array(z.string()).default([]),
    justification: z.string().optional(),
    pistes: z
      .array(z.object({ instance: z.string(), piste: z.string(), source: z.number().optional(), bib: z.string().optional() }))
      .default([]),
    reponse_sources: z.array(z.number()).default([]),
    concepts: z.array(z.string()).default([]),
    lectures: z.array(z.string()).default([]),
    maj: z.coerce.date(),
  }),
});

export const collections = { dossiers };
