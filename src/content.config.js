import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import Misiones from './misiones.js';
import { EXPERIMENTOS } from './experimentos.js';
import { RECETAS } from './nutricion.js';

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

// Una ficha por hortaliza. El nombre del archivo forma la URL.
const cultivos = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/cultivos' }),
  schema: z.object({
    orden: z.number().int(),
    nombre: z.string(),
    resumen: z.string(),
    receta: z.enum(Object.keys(RECETAS)),   // cultivo que abre la calculadora
    datos: z.array(z.object({ dato: z.string(), valor: z.string() })).min(1),
    etapas: z.array(z.object({
      nombre: z.string(), cuando: z.string(), ec: z.string(), agua: z.string(), temperatura: z.string(),
      tareas: z.array(z.string()).min(1),
      // Dibujo, uno de los dos. `guia`: planta con hilo, con sus nudos y lo que lleva encima. `roseta`: tamaño de 0 a 1
      roseta: z.number().min(0).max(1).optional(),
      guia: z.object({ especie: z.enum(['pepino', 'tomate']).default('pepino'), nudos: z.number().int().min(0).max(12), flores: z.boolean().default(false), frutos: z.boolean().default(false) }).optional(),
    })).min(1),
    casos: z.array(z.object({
      texto: z.string(), opciones: z.array(z.string()).min(2), correcta: z.number().int().min(0), porque: z.string(),
    }).refine(c => c.correcta < c.opciones.length, '`correcta` no apunta a ninguna opción')).default([]),
    fuentes: z.array(z.object({ titulo: z.string(), url: z.url(), dato: z.string() })).min(1),
  }),
});
export const collections = { lecciones, cultivos };
