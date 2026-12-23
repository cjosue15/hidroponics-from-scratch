import test from 'node:test';
import assert from 'node:assert/strict';
import { PROBLEMAS, REVISIONES, CASOS, MINIMO } from '../src/plagas.js';

const ids = PROBLEMAS.map(p => p.id);

test('cada problema tiene señal, medida y fotos', () => {
  assert.equal(new Set(ids).size, 8);
  for (const p of PROBLEMAS) {
    assert.ok(p.senal && p.medida && ['Plaga', 'Enfermedad'].includes(p.tipo), p.id);
    assert.match(p.fotos, /^https:\/\//);
  }
});
test('cada caso responde a todas las revisiones y sus dibujos existen', () => {
  assert.ok(MINIMO <= REVISIONES.length);
  for (const c of CASOS) for (const [k] of REVISIONES) {
    assert.ok(c.hallazgos[k]?.[0], `${c.texto}: falta ${k}`);
    if (c.hallazgos[k][1]) assert.ok(ids.includes(c.hallazgos[k][1]));
  }
});
test('causa y medida apuntan a una opción y explican acierto y fallo', () => {
  for (const c of CASOS) for (const p of ['causa', 'medida']) {
    const [opciones, ok, bien, mal] = c[p];
    assert.ok(opciones[ok] && bien && mal, c.texto);
    assert.equal(new Set(opciones).size, opciones.length);
  }
});
test('solo los casos de plaga o enfermedad enseñan una señal con lupa', () => {
  const vivos = PROBLEMAS.map(p => p.nombre);
  for (const c of CASOS) {
    const causa = c.causa[0][c.causa[1]], lupa = Object.values(c.hallazgos).some(h => h[1]);
    assert.equal(lupa, vivos.includes(causa), causa);
  }
  assert.equal(CASOS.filter(c => !vivos.includes(c.causa[0][c.causa[1]])).length, 2);
});
