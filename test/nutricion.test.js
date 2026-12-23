import test from 'node:test';
import assert from 'node:assert';
import { SALES, RECETAS, NUTRIENTES, OXIDO, objetivo, ppmDe, deEtiqueta, conSales, conAB, ecDe, estado } from '../src/nutricion.js';
const cerca = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, `${m || ''} ${a} ≠ ${b}`);
const L = 1892.7;   // 500 galones: el ejemplo resuelto de Penn State

test('reproduce el ejemplo resuelto de Penn State', () => {
  const ca = ppmDe(SALES.nitratoCa.pct, 895.3 / L), p = ppmDe(SALES.fosfatoK.pct, 262 / L), k = ppmDe(SALES.nitratoK.pct, 885 / L);
  cerca(ca.Ca, 90, 1); cerca(ca.N, 73.4, 1); cerca(p.P, 31, 1); cerca(p.K, 39, 1); cerca(k.K, 171, 2); cerca(k.N, 61, 1);
});
test('la etiqueta en óxidos se pasa a elemento', () => {
  const e = deEtiqueta({ N: 15, P: 5, K: 20, Ca: 10 }, true);
  cerca(e.P, 2.18, .01); cerca(e.K, 16.6, .01); cerca(e.Ca, 7.15, .01);
  assert.equal(deEtiqueta({ Ca: 10 }).Ca, 10);
});
test('los factores de óxido salen de las masas atómicas', () => {
  cerca(OXIDO.P, 61.95 / 141.94, .001); cerca(OXIDO.K, 78.2 / 94.2, .001); cerca(OXIDO.Ca, 40.08 / 56.08, .001); cerca(OXIDO.Mg, 24.305 / 40.304, .001);
});
test('con sales, ninguna receta se pasa del objetivo y lechuga y pepino quedan cerca', () => {
  for (const [c, r] of Object.entries(RECETAS)) for (const e in r.etapas) for (const pl of [false, true]) {
    const m = objetivo(c, e, pl), { ppm, gPorL } = conSales(m);
    for (const n of NUTRIENTES) assert.ok(ppm[n] <= m[n] + .01, `${c} ${e} ${n}`);
    assert.ok(Object.values(gPorL).every(x => x >= 0));
    if (c !== 'tomate') for (const n of NUTRIENTES) assert.equal(estado(ppm[n], m[n]), 'bien', `${c} ${n}`);
  }
});
test('lo que ya trae el agua se descuenta', () => {
  const m = objetivo('lechuga', 'hojas'), sin = conSales(m), con = conSales(m, { Ca: 40, Mg: 10 });
  assert.ok(con.gPorL.nitratoCa < sin.gPorL.nitratoCa); cerca(con.ppm.Ca + 40, 90, .1); cerca(con.ppm.Mg + 10, 24, .1);
});
test('A y B llegan al nitrógeno de la receta, y sin nitrógeno no hay dosis', () => {
  const r = conAB(objetivo('lechuga', 'hojas'), { N: 3.8, Ca: 3 }, { N: 1.2, K: 5 });
  cerca(r.ppm.N, 150, .01); cerca(r.gPorL, 3, .01);
  assert.equal(conAB(objetivo('lechuga', 'hojas'), {}, {}).gPorL, 0);
});
test('la EC estimada es creíble', () => {
  cerca(ecDe(objetivo('lechuga', 'hojas')), 1.2, .15); cerca(ecDe(objetivo('pepino', 'planta')), 2, .15);
});

test('la receta suave de pepino se puede preparar con las cinco sales', () => {
  const meta = objetivo('pepino', 'suave'), { ppm } = conSales(meta);
  for (const n in meta) assert.ok(Math.abs(ppm[n] - meta[n]) < 1, `${n}: ${ppm[n]} y la receta pide ${meta[n]}`);
  assert.ok(ecDe(ppm) < ecDe(objetivo('pepino', 'planta')));
});
