import test from 'node:test';
import assert from 'node:assert/strict';
import { BASE, CASOS, DECISIONES, ESTACIONES, VIENTOS, cabe, caudal, mediodia, madrugada, leer } from '../src/clima.js';

const abierto = { ...BASE, lados: 100, techo: 100 };
const dia = o => leer(o, 'dia').id, noche = o => leer(o, 'noche').id;

test('el aire guarda más o menos el doble de agua con 11 °C más', () => {
  assert.ok(Math.abs(cabe(21) / cabe(10) - 2) < .1);
  assert.ok(Math.abs(cabe(20) - 17.3) < .2);
});
test('con rendijas abajo se encierra el calor; con los lados abiertos, no', () => {
  assert.ok(mediodia(BASE).t > 35 && dia(BASE) === 'encerrado');
  assert.ok(mediodia(abierto).sube < 4);
  assert.equal(dia(abierto), 'bien');
});
test('ventilar nunca enfría por debajo de la temperatura de fuera', () => {
  for (const estacion in ESTACIONES) for (const viento in VIENTOS) for (const ventilador of ['no', 'saca', 'mueve'])
    assert.ok(mediodia({ ...abierto, estacion, viento, ventilador, sombra: 70 }).sube > 0);
});
test('la malla fina calienta y la sombra enfría menos de lo que anuncia', () => {
  const con = mediodia({ ...abierto, malla: true }), sin = mediodia({ ...abierto, malla: false }), sombra = mediodia({ ...abierto, sombra: 50 });
  assert.ok(con.t > sin.t && sombra.t < con.t);
  assert.ok(sombra.sube > con.sube * .7);
});
test('con brisa, el viento mueve mucho más aire que el calor', () => {
  const q = mediodia(abierto).q;
  assert.ok(q.viento > 2 * q.calor);
  assert.equal(caudal({ ...abierto, lados: 0 }, 5).viento, 0);
});
test('mover el aire no lo renueva; sacarlo sí', () => {
  const calma = { ...abierto, viento: 'calma' };
  assert.equal(mediodia({ ...calma, ventilador: 'mueve' }).t, mediodia(calma).t);
  assert.ok(mediodia({ ...calma, ventilador: 'saca' }).t < mediodia(calma).t);
});
test('de noche, cerrado gotea; en invierno abrir no basta y mover el aire sí', () => {
  for (const estacion in ESTACIONES) assert.equal(noche({ ...BASE, estacion, lados: 0, techo: 0 }), 'gotea');
  const inv = { ...abierto, estacion: 'invierno' };
  assert.equal(noche(inv), 'moja');
  assert.equal(noche({ ...inv, ventilador: 'mueve' }), 'bien');
  assert.ok(madrugada(inv).hr >= 95);
});
test('la sombra del verano deja sin luz el invierno', () => {
  assert.equal(dia({ ...abierto, estacion: 'invierno' }), 'bien');
  assert.equal(dia({ ...abierto, estacion: 'invierno', sombra: 50 }), 'oscuro');
});
test('cada decisión es correcta una vez y el modelo respalda los casos', () => {
  assert.equal(new Set(CASOS.map(c => c.correcta)).size, DECISIONES.length);
  const id = CASOS.map(c => leer(c.o, c.momento).id);
  assert.equal(id[0], 'encerrado'); assert.equal(id[2], 'oscuro'); assert.equal(id[3], 'moja'); assert.equal(id[4], 'encerrado');
  assert.ok(mediodia(CASOS[0].o).t > 35);
  assert.ok(mediodia(CASOS[1].o).sube < 2);
  assert.notEqual(dia({ ...CASOS[4].o, ventilador: 'saca' }), 'encerrado');
});
