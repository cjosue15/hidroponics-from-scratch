// Cada misión debe poder resolverse siguiendo su propia pista, y no resolverse sola.
import test from 'node:test';
import assert from 'node:assert';
import S from '../src/sim.js';
import M from '../src/misiones.js';
const get = id => M.start(M.list.find(m => m.id === id));
const play = (s, days, act) => { for (let i = 0; i < days * 24 && !s.mission.done; i++) { if (i % 6 === 0) act?.(s); S.step(s); M.check(s); } return s.mission.done; };
const fixPH = s => { let n = 0; while (S.ph(s) > 6 && n++ < 100) S.addAcid(s, 1); };
const care = s => { S.addWater(s, 99); while (S.ec(s) < 1.2) S.addNutrient(s, 1); fixPH(s); };

test('no se resuelven sin hacer nada', () => { for (const m of M.list) assert.ok(!play(M.start(m), 40), m.id); });
test('primer tanque', () => { const s = get('primer-tanque'); S.addNutrient(s, 60); assert.ok(S.ec(s) > 1.3 && S.ec(s) < 1.5); assert.ok(play(s, 4, fixPH)); });
test('agua dura', () => { const s = get('agua-dura'); assert.ok(play(s, 8, fixPH)); assert.ok(s.used.acid > 60 && s.used.acid < 90, 'ácido ' + s.used.acid); });
test('ec alta', () => { const s = get('ec-alta'); S.drain(s, 0.25); S.addWater(s, 99); assert.ok(play(s, 5, fixPH)); });
test('bomba rota', () => { const s = get('bomba-rota'); s.pump = true; s.temp = 20; assert.ok(play(s, 12, care)); });
test('vacaciones', () => { const s = get('vacaciones'); fixPH(s); Object.assign(s.auto, { on: true, ml: 2, band: 0.2, every: 2 }); assert.ok(play(s, 13)); });
test('cosecha', () => assert.ok(play(get('cosecha'), 40, care)));
