import test from 'node:test';
import assert from 'node:assert/strict';
import { regar, leer, nivelEc, distintos, PLANTAS, ETAPAS, CLIMAS, LECTURAS, DECISIONES, META } from '../src/riego.js';

const base = { cultivo: 'cherry', etapa: 'adulta', clima: 'templado', riegos: 12, minutos: 2, ec: 1.8 };
const id = o => leer(o, regar(o)).id;

test('el agua cuadra: lo que entra es lo que bebe más lo que sale', () => {
  const r = regar(base);
  assert.ok(Math.abs(r.aplicado - r.bebido - r.sale) < 1e-9);
  assert.equal(id(base), 'bien');
});
test('todo cultivo, etapa y clima tiene un riego ajustado al alcance de los controles', () => {
  for (const cultivo in PLANTAS) for (const etapa in ETAPAS) for (const clima in CLIMAS) {
    let hay = false;
    for (let riegos = 1; riegos <= 24; riegos++) for (let minutos = .5; minutos <= 15; minutos += .5)
      hay ||= id({ cultivo, etapa, clima, riegos, minutos, ec: PLANTAS[cultivo][etapa].ec }) === 'bien';
    assert.ok(hay, `${cultivo} ${etapa} ${clima}`);
  }
});
test('la misma agua en un solo riego deja a la planta con sed', () => {
  const o = { ...base, riegos: 2, minutos: 12 };
  assert.equal(regar(o).aplicado, regar(base).aplicado);
  assert.equal(id(o), 'espaciado');
});
test('si riegas más, sale más y con menos sales', () => {
  const a = regar({ ...base, minutos: 2 }), b = regar({ ...base, minutos: 3 });
  assert.ok(b.parte > a.parte && b.ecSale < a.ecSale);
  assert.equal(id({ ...base, minutos: 4 }), 'mucho');
  assert.equal(id({ ...base, minutos: 1 }), 'seco');
});
test('una solución fuerte acumula sales y una floja deja poca comida', () => {
  assert.equal(id({ ...base, ec: 2.2 }), 'alta');
  assert.equal(id({ ...base, ec: 3.2 }), 'lavar');
  assert.ok(regar({ ...base, ec: 1.2 }).ecSale < 1.2);
});
test('el calor convierte un riego correcto en escaso', () => {
  assert.equal(id({ ...base, clima: 'caluroso' }), 'seco');
});
test('un gotero atascado se nota al comparar los dos baldes', () => {
  assert.ok(distintos(regar(base), regar(base, .3)));
  assert.ok(!distintos(regar(base), regar(base)));
});
test('los cortes de EC son los de la tabla de la lección', () => {
  assert.deepEqual([-1.2, -1, 0, .5, .7, 1, 2.9, 3].map(nivelEc), ['baja', 'bien', 'bien', 'bien', 'vigilar', 'alta', 'alta', 'lavar']);
});
test('las lecturas apuntan a una decisión, sin repetirla, y sus cifras la respaldan', () => {
  assert.equal(new Set(LECTURAS.map(l => l.correcta)).size, DECISIONES.length);
  for (const l of LECTURAS) {
    const [pct, sale] = l.baldes[0], n = nivelEc(+(sale - l.entra).toFixed(2));
    assert.ok(DECISIONES[l.correcta] && l.porque, l.texto);
    if (l.correcta === 0) assert.ok(pct < META[0] * 100);
    if (l.correcta === 1) assert.ok(pct > META[1] * 100 && n === 'bien');
    if (l.correcta === 2) assert.equal(n, 'alta');
    if (l.correcta === 3) assert.equal(n, 'lavar');
    if (l.correcta === 4) assert.ok(pct - l.baldes[1][0] > 10);
  }
});
