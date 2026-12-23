import { getCollection } from 'astro:content';

export const lecciones = (await getCollection('lecciones')).sort((a, b) => a.data.orden - b.data.orden);
// Lo justo para las listas y el progreso
export const resumen = lecciones.map(({ id, data: d }) => ({ id, titulo: d.titulo, resumen: d.resumen, minutos: d.minutos, preguntas: d.preguntas.length }));
