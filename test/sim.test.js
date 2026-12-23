// node --test
import test from 'node:test';
import assert from 'node:assert';
import S from '../src/sim.js';
const run = (s, days, each) => { for (let i = 0; i < days * 24; i++) { each?.(s, i); S.step(s); } return s; };
const good = o => S.create({ ec: 1.4, ph: 5.9, ...o });

test('el agua conserva su pH de partida', () => {
  for (const [k, w] of Object.entries(S.WATERS)) assert.ok(Math.abs(S.ph(S.create({ water: k })) - w.ph) < 0.15, k);
});
test('a más alcalinidad, más ácido para el mismo pH', () => {
  const need = water => { const s = S.create({ water }); let ml = 0; while (S.ph(s) > 5.9) { S.addAcid(s, 0.5); ml += 0.5; } return ml; };
  assert.ok(need('osmosis') < need('blanda') / 2); assert.ok(need('dura') > 3 * need('blanda'));
});
test('evaporar agua sube la EC y diluir la baja', () => {
  const s = good(); const e = S.ec(s); s.W /= 2; assert.ok(Math.abs(S.ec(s) - 2 * e) < 1e-9);
  S.addWater(s, 10); assert.ok(S.ec(s) < 2 * e);
});
test('el pH rebota al escapar el CO2', () => {
  const s = S.create({ water: 'dura' }); while (S.ph(s) > 5.8) S.addAcid(s, 1);
  const a = S.ph(s); run(s, 1); assert.ok(S.ph(s) > a + 0.3);
});
test('lechuga bien cuidada: 150-230 g y 2-7 L por planta en 35 días', () => {
  const s = run(good({ auto: { on: true } }), 35);
  assert.ok(s.mass > 150 && s.mass < 230, 'masa ' + s.mass); assert.ok(s.health > 0.9);
  const l = s.used.water / 4; assert.ok(l > 2 && l < 7, 'agua ' + l);
});
test('sin cuidado el pH sube y sin bomba una planta adulta sufre', () => {
  const a = good({ mass: 100 }), p = S.ph(a); run(a, 5); assert.ok(S.ph(a) > p);
  const b = run(good({ mass: 180, pump: false, temp: 27 }), 3);
  assert.ok(b.health < 0.8 && S.diagnose(b).some(d => d.id === 'oxygen'));
});
test('EC excesiva sube sola; todos los cultivos terminan sanos con autopiloto', () => {
  const s = good({ mass: 120, ec: 3 }); run(s, 3); assert.ok(S.ec(s) > 3);
  for (const k of Object.keys(S.CROPS)) {
    const c = S.CROPS[k], e = (c.ecRec[0] + c.ecRec[1]) / 2;
    const x = run(S.create({ crop: k, ec: e, ph: 5.9, volume: 40, plants: 2, ppfd: c.dli[1] / 16 / 0.0036 + 20, auto: { on: true, ec: e, nut: 8, ml: 4 } }), 60);
    assert.ok(x.health > 0.9, k + ' ' + x.health);
  }
});
test('dosis grande con banda estrecha oscila', () => {
  const d = (ml, band) => run(good({ water: 'osmosis', auto: { on: true, ml, band, every: 1 } }), 5).used.doses;
  assert.ok(d(15, 0.05) > 5 * d(1, 0.3) + 10);
});
