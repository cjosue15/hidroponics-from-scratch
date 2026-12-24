import test from 'node:test';
import assert from 'node:assert/strict';
import { BASE, CASOS, COSECHA, DECISIONES, ENVASES, LUGARES, aspecto, durar, enDias } from '../src/poscosecha.js';

const bien = (cultivo, lugar) => durar({ ...BASE, cultivo, lugar, envase: 'agujeros' });
const mejorLugar = c => Object.keys(LUGARES).reduce((a, b) => bien(c, b).dias > bien(c, a).dias ? b : a);

test('la lechuga quiere la zona fría; el cherry y el pepino, no', () => {
  assert.equal(mejorLugar('lechuga'), 'nevera');
  for (const c of ['cherry', 'pepino']) { assert.notEqual(mejorLugar(c), 'nevera'); assert.equal(bien(c, 'nevera').causa, 'frio'); }
});
test('los días en frío no superan los publicados', () => {
  assert.ok(bien('lechuga', 'nevera').dias <= 21 && durar({ ...BASE, lugar: 'nevera', envase: 'agujeros', raiz: true }).dias <= 21);
  assert.ok(bien('pepino', 'templada').dias <= 14 && bien('cherry', 'templada').dias <= 10);
});
test('mojar, encerrar o juntar con tomate nunca alarga la duración', () => {
  for (const cultivo in COSECHA) for (const lugar in LUGARES) for (const envase in ENVASES) {
    const o = { ...BASE, cultivo, lugar, envase }, d = durar(o).dias;
    assert.ok(durar({ ...o, mojado: true }).dias < d);
    assert.ok(durar({ ...o, vecino: true }).dias <= d);
    assert.ok(d <= durar({ ...o, envase: 'agujeros' }).dias);
  }
});
test('el tomate no cambia al cherry y la raíz solo cuenta en la lechuga', () => {
  const c = { ...BASE, cultivo: 'cherry' };
  assert.equal(durar({ ...c, vecino: true }).dias, durar(c).dias);
  assert.equal(durar({ ...c, raiz: true }).dias, durar(c).dias);
  assert.ok(durar({ ...BASE, raiz: true }).dias > durar(BASE).dias);
});
test('en cada caso, la respuesta es el cambio que más días suma', () => {
  assert.equal(new Set(CASOS.map(c => c.correcta)).size, DECISIONES.length);
  for (const c of CASOS) {
    const dias = DECISIONES.map(([, cambio]) => durar({ ...c.o, ...cambio }).dias);
    dias.forEach((d, i) => i === c.correcta || assert.ok(d < dias[c.correcta], `${c.texto} → ${DECISIONES[i][0]}`));
    assert.ok(dias[c.correcta] > durar(c.o).dias);
  }
});
test('el aspecto y el texto siguen a los días', () => {
  assert.deepEqual([1, 4, 10].map(aspecto), [2, 1, 0]);
  assert.equal(enDias(1), '1 día o menos');
  assert.equal(bien('lechuga', 'nevera').causa, 'bien');
});
