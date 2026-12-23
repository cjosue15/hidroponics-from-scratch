import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import Misiones from './misiones.js';
import { EXPERIMENTOS } from './experimentos.js';

// El nombre del archivo es el id de la lección: forma la URL y la clave del progreso guardado.
const lecciones = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/lecciones' }),
  schema: z.object({
    orden: z.number().int(),
    titulo: z.string(),
    resumen: z.string(),
    minutos: z.number(),
    experimento: z.enum(EXPERIMENTOS).optional(),
    mision: z.enum(Misiones.list.map(m => m.id)).optional(),
    preguntas: z.array(z.object({
      pregunta: z.string(),
      opciones: z.array(z.string()).min(2),
      correcta: z.number().int().min(0),   // índice, desde 0
      porque: z.string(),
    }).refine(p => p.correcta < p.opciones.length, '`correcta` no apunta a ninguna opción')).min(1),
  }),
});
export const collections = { lecciones };
