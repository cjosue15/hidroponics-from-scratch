import test from 'node:test';
import assert from 'node:assert/strict';
import { contacto, HUECO, PLANTULAS, DECISIONES, SEMILLAS, FASES } from '../src/siembra.js';

const id = (r, a) => contacto(r, a).id;

test('una raíz corta no llega a una lámina fina, y subir el nivel lo arregla', () => {
  assert.equal(id(10, 3), 'seca');
  assert.equal(id(10, 16), 'bien');
});
test('con 2 a 3 cm de raíz basta el agua que retiene una reducción', () => {
  for (const r of [20, 25, 30]) assert.equal(id(r, 10), 'bien');
});
test('el nivel del primer día sobra cuando la raíz es larga', () => {
  assert.equal(id(80, 16), 'honda');
  assert.equal(id(80, 4), 'bien');
});
test('el agua nunca debe llegar a la canastilla', () => {
  for (const r of [0, 30, 100]) assert.equal(id(r, HUECO + 1), 'empapada');
});
test('las plántulas apuntan a una decisión y las tres aparecen', () => {
  for (const p of PLANTULAS) assert.ok(DECISIONES[p.correcta] && p.porque && p.dibujo, p.texto);
  assert.equal(new Set(PLANTULAS.map(p => p.correcta)).size, 3);
});
test('cada cultivo tiene texto en todas las fases y se espera más de lo que tarda en asomar', () => {
  assert.equal(FASES.length, 5);
  for (const s of Object.values(SEMILLAS)) {
    assert.ok(s.limite > s.asoma[1], s.nombre);
    for (const f of FASES) assert.ok(f.cuando(s) && f.pasa && f.haces(s), `${s.nombre}: ${f.nombre}`);
  }
});
