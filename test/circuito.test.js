import test from 'node:test';
import assert from 'node:assert';
import { solve, BASE, BOMBAS, pumpHead, friction } from '../src/circuito.js';
const has = (o, id) => solve(o).issues.some(i => i.id === id);

test('el circuito de ejemplo funciona sin avisos', () => {
  const r = solve(); assert.deepEqual(r.issues, []); assert.ok(r.per >= 1 && r.per <= 2, 'caudal ' + r.per);
});
test('en el punto de trabajo, bomba y circuito se igualan', () => {
  const r = solve(); assert.ok(Math.abs(pumpHead(BOMBAS[BASE.pump], r.q) - BASE.height - friction(BASE, r.q)) < 1e-6);
});
test('más altura, tubo más fino, válvula cerrada o filtro sucio dan menos caudal', () => {
  const q = solve().q;
  for (const o of [{ height: 1.4 }, { dia: 10 }, { length: 10 }, { valve: 40 }, { dirt: 80 }]) assert.ok(solve(o).q < q, JSON.stringify(o));
});
test('cada avería se detecta', () => {
  assert.ok(has({ on: false }, 'off')); assert.equal(solve({ on: false }).q, 0);
  assert.ok(has({ pump: 'mini' }, 'head')); assert.ok(has({ clog: 90 }, 'overflow'));
  assert.ok(has({ dirt: 85 }, 'low')); assert.ok(has({ slope: 1 }, 'flat')); assert.ok(has({ pump: 'grande', dia: 20 }, 'high'));
});
