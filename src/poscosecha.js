// Cuánto dura lo cosechado según cómo se guarda. Sin DOM.
// Días orientativos: en frío se apoyan en FAO, Rutgers y Maine; en la mesa son estimaciones del curso.
export const LUGARES = {
  verano: { nombre: 'Mesa, verano', t: 27 },
  invierno: { nombre: 'Mesa, invierno', t: 17 },
  templada: { nombre: 'Nevera, zona templada', t: 8 },
  nevera: { nombre: 'Nevera, zona fría', t: 4 },
};
export const ENVASES = { suelto: 'Suelto', cerrada: 'Bolsa cerrada', agujeros: 'Bolsa con agujeros' };
// dias: bien guardado en cada lugar. envase, mojado y vecino: parte de esos días que queda
export const COSECHA = {
  lechuga: { nombre: 'Lechuga', dias: { verano: 1, invierno: 2, templada: 6, nevera: 10 }, envase: { suelto: .4, cerrada: .8, agujeros: 1 }, mojado: .6, vecino: .6 },
  cherry: { nombre: 'Cherry', dias: { verano: 4, invierno: 7, templada: 8, nevera: 5 }, envase: { suelto: 1, cerrada: .6, agujeros: 1 }, mojado: .6, vecino: 1 },
  pepino: { nombre: 'Pepino', dias: { verano: 3, invierno: 6, templada: 7, nevera: 3 }, envase: { suelto: .7, cerrada: .8, agujeros: 1 }, mojado: .7, vecino: .7 },
};
export const BASE = { cultivo: 'lechuga', lugar: 'verano', envase: 'suelto', mojado: false, vecino: false, raiz: false };

const CAUSAS = {
  calor: ['El calor la envejece', 'Sigue respirando y gastando sus reservas. Cuanto más calor, más deprisa.'],
  frio: ['Daño por frío', 'Este fruto no tolera tanto frío: salen manchas hundidas y pierde sabor. Pásalo a un lugar menos frío.'],
  seco: ['Pierde agua', 'Sin envase, el aire se lleva el agua y se pone blando. Una bolsa con agujeros lo frena.'],
  encierro: ['Humedad encerrada', 'En la bolsa cerrada el agua se condensa y aparecen hongos. Hazle agujeros o deja la tapa entreabierta.'],
  mojado: ['Se guardó mojado', 'El agua sobre la piel o las hojas acelera la pudrición. Sécalo bien, o lávalo justo antes de comer.'],
  etileno: ['El tomate lo envejece', 'Suelta etileno, que amarillea el pepino y mancha la lechuga. Guárdalos separados.'],
};

export function durar(o) {
  const c = COSECHA[o.cultivo], mejor = Math.max(...Object.values(c.dias));
  const partes = {
    [o.cultivo !== 'lechuga' && LUGARES[o.lugar].t < 10 ? 'frio' : 'calor']: c.dias[o.lugar] / mejor,
    [o.envase === 'cerrada' ? 'encierro' : 'seco']: c.envase[o.envase],
    mojado: o.mojado ? c.mojado : 1, etileno: o.vecino ? c.vecino : 1,
  };
  const dias = mejor * Object.values(partes).reduce((a, b) => a * b, 1) * (o.cultivo === 'lechuga' && o.raiz ? 1.5 : 1);
  const [causa, parte] = Object.entries(partes).sort((a, b) => a[1] - b[1])[0];
  return parte > .85 ? { dias, causa: 'bien', titulo: 'Bien guardado', texto: 'No hay nada importante que mejorar. Revísalo cada dos días y come primero lo más maduro.' } : { dias, causa, titulo: CAUSAS[causa][0], texto: CAUSAS[causa][1] };
}
export const enDias = d => d < 1.5 ? '1 día o menos' : `unos ${Math.round(d)} días`;
// Aspecto al tercer día: 0 fresco, 1 cansado, 2 perdido
export const aspecto = d => d < 3 ? 2 : d < 5 ? 1 : 0;

// Cada decisión, con lo que cambia en el modelo
export const DECISIONES = [
  ['Meterlo en la zona fría de la nevera', { lugar: 'nevera' }],
  ['Pasarlo a un lugar menos frío', { lugar: 'templada' }],
  ['Separarlo del tomate', { vecino: false }],
  ['Secarlo antes de guardarlo', { mojado: false }],
  ['Ponerlo en una bolsa con agujeros', { envase: 'agujeros' }],
];
export const CASOS = [
  { o: { ...BASE, envase: 'agujeros' }, texto: 'Lechuga cortada esta mañana, en su bolsa con agujeros, sobre la mesa. Es febrero y a mediodía ya está blanda.', correcta: 0, porque: 'La hoja gasta sus reservas muy rápido con calor. El frío es lo que más días le suma, y cuanto antes, mejor.' },
  { o: { ...BASE, cultivo: 'pepino', lugar: 'nevera', envase: 'agujeros' }, texto: 'Pepino al fondo de la nevera, a 4 °C. Al cuarto día tiene manchas hundidas y acuosas.', correcta: 1, porque: 'Es daño por frío. El pepino prefiere de 10 a 13 °C: la zona menos fría de la nevera, y por pocos días.' },
  { o: { ...BASE, cultivo: 'pepino', lugar: 'templada', envase: 'agujeros', vecino: true }, texto: 'Pepino en la zona templada de la nevera, en su bolsa y junto a unos tomates maduros. Amarillea enseguida.', correcta: 2, porque: 'El tomate suelta etileno al madurar, y el pepino es sensible. Sepáralos aunque la temperatura sea buena.' },
  { o: { ...BASE, lugar: 'nevera', envase: 'agujeros', mojado: true }, texto: 'Lechuga lavada al cosechar y guardada en la nevera sin escurrir. A los pocos días hay hojas viscosas.', correcta: 3, porque: 'El agua entre las hojas favorece la pudrición. Guárdala sin lavar, o sécala por completo antes.' },
  { o: { ...BASE, lugar: 'nevera' }, texto: 'Lechuga suelta en el estante de la nevera. No huele mal ni tiene manchas, pero está flácida.', correcta: 4, porque: 'El aire de la nevera es seco y se lleva su agua. La bolsa mantiene la humedad y los agujeros evitan que se condense.' },
];
