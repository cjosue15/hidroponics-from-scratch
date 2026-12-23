import { getCollection } from 'astro:content';

export const cultivos = (await getCollection('cultivos')).sort((a, b) => a.data.orden - b.data.orden);
export const resumenCultivos = cultivos.map(({ id, data: d }) => ({ id, nombre: d.nombre, resumen: d.resumen }));
