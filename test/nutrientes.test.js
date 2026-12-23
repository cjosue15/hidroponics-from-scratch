import test from 'node:test';
import assert from 'node:assert';
import S from '../src/sim.js';
const run = (s, days, each) => { for (let i = 0; i < days * 24; i++) { each?.(s, i); S.step(s); } return s; };
const est = (s, id) => S.analisis(s).find(x => x.id === id).estado, ids = s => S.diagnose(s).map(d => d.id);

test('un A y B equilibrado nunca crea carencias, en ningún cultivo ni agua', () => {
  for (const crop in S.CROPS) for (const water in S.WATERS) {
    const c = S.CROPS[crop], ec = (c.ecRec[0] + c.ecRec[1]) / 2 + S.WATERS[water].ec;
    const s = run(S.create({ crop, water, ec, ph: 5.9, volume: 40, plants: 2, auto: { on: true, ec, nut: 8, ml: 4 } }), 50);
    assert.ok(Math.min(...Object.values(s.tej)) > .9, `${crop} ${water} ${JSON.stringify(s.tej)}`);
  }
});
test('sin un nutriente, el síntoma tarda días, se ve en la planta y solo señala a ese', () => {
  for (const i of ['N', 'P', 'K', 'Ca', 'Mg', 'Fe']) {
    const s = S.create({ water: 'osmosis', ec: 1.5, ph: 5.9, mass: 40 }), fijar = x => { if (i === 'P') x.P = 0; else x.E[i] = 0; };
    run(s, .5, fijar); assert.ok(!ids(s).includes('def-' + i), i + ' demasiado pronto');
    run(s, 4, fijar); assert.deepEqual(ids(s).filter(x => x.startsWith('def-')), ['def-' + i]);
  }
});
test('mucho potasio deja fuera al magnesio aunque el agua tenga bastante', () => {
  const s = S.create({ crop: 'tomate', ec: 2, ph: 5.9, volume: 40 }); assert.equal(est(s, 'Mg'), 'bien');
  s.E.K = 900 * s.W; assert.equal(est(s, 'Mg'), 'compite');
});
test('cada sal suma lo que dice su etiqueta', () => {
  const s = S.create({ water: 'osmosis' }), ec = S.ec(s); S.addSalt(s, 'nitratoCa', 10);
  assert.ok(Math.abs(S.ppm(s, 'Ca') - 95) < .01 && Math.abs(S.ppm(s, 'N') - 77.5) < .01); assert.ok(S.ec(s) - ec > .4 && S.ec(s) - ec < .55);
  S.addSalt(s, 'fosfatoK', 1); assert.ok(Math.abs(S.ppm(s, 'P') - 11.35) < .05);
});
test('vaciar no cambia las ppm, y ninguna cantidad baja de cero', () => {
  const s = S.create({ ec: 1.4 }), k = S.ppm(s, 'K'); S.drain(s, .5); assert.ok(Math.abs(S.ppm(s, 'K') - k) < 1e-9);
  s.mass = 200; run(s, 30); assert.ok([s.N, s.P, ...Object.values(s.E)].every(x => x >= 0 && Number.isFinite(x)));
});
test('un tanque guardado con la versión anterior se completa', () => {
  const s = S.create({ water: 'dura', ec: 1.6 }), E = { ...s.E }; delete s.E; delete s.tej; S.completar(s);
  for (const i in E) assert.ok(Math.abs(s.E[i] - E[i]) < 1e-6, i); S.step(s); assert.ok(Number.isFinite(s.health) && Number.isFinite(S.ec(s)));
});
