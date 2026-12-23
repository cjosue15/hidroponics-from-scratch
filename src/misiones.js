// Misiones del laboratorio. ok(s) debe cumplirse durante `hold` horas seguidas.
import S from './sim.js';

const both = s => { const r = S.inRange(s); return r.ph && r.ec; };
const sano = (s, id) => S.analisis(s).find(x => x.id === id).estado === 'bien' && s.tej[id] > .8;
const M = [
  { id: 'primer-tanque', title: 'Prepara tu primer tanque', hold: 24,
    goal: 'pH y EC en rango durante 24 h seguidas.',
    brief: 'Tienes 20 L de agua de grifo blanda y cuatro plántulas de lechuga. No hay nada disuelto todavía.',
    hint: 'Primero nutrientes, después pH: el fertilizante también mueve el pH. Con unos 60 mL de A y B llegas a una EC cercana a 1.4. Mide de nuevo unas horas después.',
    learn: 'El orden importa: agua, nutrientes, pH. Al revés, corriges el pH dos veces.',
    setup: { water: 'blanda' }, ok: both },
  { id: 'agua-dura', title: 'Doma el agua dura', hold: 72,
    goal: 'pH y EC en rango durante 72 h seguidas.',
    brief: 'Tu grifo trae mucha alcalinidad. Bajas el pH a 5.8, te vas a dormir y por la mañana vuelve a estar en 7.',
    hint: 'El ácido convierte bicarbonato en CO₂, que tarda horas en escapar. Mientras quede bicarbonato, el pH rebota. Dosifica, avanza unas horas, mide y repite: hacen falta unos 85 mL en total.',
    learn: 'El pH dice dónde estás; la alcalinidad dice cuánto cuesta moverte. En agua dura se gasta primero la alcalinidad.',
    setup: { water: 'dura', ec: 1.6 }, ok: both },
  { id: 'ec-alta', title: 'La EC sube sola', hold: 24,
    goal: 'EC entre 0.8 y 1.8 y pH en rango durante 24 h.',
    brief: 'No has añadido fertilizante en días y la EC no deja de subir. Las puntas de las lechugas se están quemando.',
    hint: 'Las plantas beben más agua que sales. Rellena con agua; si no basta, vacía un 25 % y vuelve a rellenar. Luego corrige el pH.',
    learn: 'EC que sube: solución demasiado concentrada. EC que baja: las plantas piden más. La tendencia te dice más que el valor.',
    setup: { mass: 110, volume: 20, ec: 2.1, ph: 6.1 }, tweak(s) { s.W *= 0.8; for (const k of ['B', 'C', 'P']) s[k] *= 0.8; s.health = 0.8; }, ok: both },
  { id: 'bomba-rota', title: 'Se paró la bomba', hold: 48,
    goal: 'Oxígeno sobre 6 mg/L y salud sobre 80 % durante 48 h.',
    brief: 'Ola de calor, corte de luz y lechugas casi listas. El agua está a 28 °C y las raíces huelen mal.',
    hint: 'Enciende el aireador y baja el agua a 18–22 °C. El agua fría guarda más oxígeno. Después cuida el pH mientras las raíces se recuperan.',
    learn: 'El oxígeno es el fallo más rápido de todos: el pH te da días, la falta de aire te da horas en plantas grandes.',
    setup: { mass: 170, temp: 28, pump: false, ec: 1.4, ph: 6 }, tweak(s) { s.health = 0.65; s.roots = 0.5; }, ok: s => s.DO > 6 && s.health > 0.8 },
  { id: 'vacaciones', title: 'Diez días fuera', hold: 240,
    goal: 'Diez días con el autopiloto encendido y pH y EC en rango.',
    brief: 'Te vas diez días. Configura el autopiloto con agua dura y plantas a medio crecer, enciéndelo y no toques nada más.',
    hint: 'Deja el tanque en rango antes de irte. Luego usa dosis de unos 2 mL, banda de ±0.2, revisión cada 2 h y relleno automático.',
    learn: 'Dosis pequeñas, pausa para mezclar y banda muerta. Es el mismo control con histéresis de un termostato.',
    setup: { water: 'dura', mass: 60, ec: 1.6, ph: 6.6 }, ok: s => s.auto.on && both(s) },
  { id: 'falta-nitrogeno', title: 'La EC miente', hold: 24,
    goal: 'Nitrógeno recuperado en la planta, con pH y EC en rango, durante 24 h.',
    brief: 'La EC lleva días en 1.1 y el pH en 5.9. Aun así, las hojas de abajo se ponen amarillas. Alguien repuso el tanque solo con sulfatos.',
    hint: 'Abre el análisis: hay potasio y magnesio, pero casi nada de nitrógeno. Añade 10 g de nitrato de calcio, o vacía la mitad y repón con A y B. Dale varios días.',
    learn: 'La EC suma sales sin decir cuáles. Dos tanques con la misma EC pueden alimentar muy distinto.',
    setup: { mass: 50, ec: 1.1, ph: 5.9 }, tweak(s) { s.E.N = 12 * s.W; s.tej.N = .45; }, ok: s => both(s) && sano(s, 'N') },
  { id: 'falta-calcio', title: 'Las puntas se queman', hold: 24,
    goal: 'Calcio recuperado en la planta, con pH y EC en rango, durante 24 h.',
    brief: 'Agua de ósmosis y un fertilizante que no declara calcio en la etiqueta. Las hojas nuevas salen con las puntas marrones.',
    hint: 'La ósmosis no trae calcio, y tu fertilizante tampoco. Añade 8 g de nitrato de calcio y corrige el pH si se mueve. La planta tarda unos días en recuperar su reserva.',
    learn: 'Con agua de ósmosis, todo lo que come la planta sale de tus botes. Si la etiqueta no dice calcio, no hay calcio.',
    setup: { water: 'osmosis', mass: 50, ec: 1.6, ph: 5.9 }, tweak(s) { s.N -= s.E.Ca / 200.4; s.E.Ca = 3 * s.W; s.N += s.E.Ca / 200.4; s.tej.Ca = .45; }, ok: s => both(s) && sano(s, 'Ca') },
  { id: 'exceso-potasio', title: 'Está, pero no entra', hold: 24,
    goal: 'Potasio en 500 ppm o menos y magnesio recuperado, con pH y EC en rango, durante 24 h.',
    brief: 'Tomates en flor. Les echaste un «potenciador de floración» y ahora las hojas viejas amarillean entre los nervios.',
    hint: 'El análisis muestra magnesio suficiente y potasio disparado: compiten. No añadas magnesio. Vacía un 25 % tres veces, rellena y repón con A y B hasta una EC cercana a 2.',
    learn: 'Un exceso puede parecer una falta. Quitar lo que sobra funciona mejor que añadir encima.',
    setup: { crop: 'tomate', plants: 2, volume: 40, mass: 200, ppfd: 400, ec: 2, ph: 5.9 }, tweak(s) { s.N += (600 * s.W - s.E.K) / 391; s.E.K = 600 * s.W; s.N += (34 * s.W - s.E.Mg) / 121.5; s.E.Mg = 34 * s.W; s.tej.Mg = .45; }, ok: s => both(s) && sano(s, 'Mg') && S.ppm(s, 'K') <= 500 },
  { id: 'cosecha', title: 'De plántula a cosecha', hold: 1,
    goal: 'Lechugas de 150 g o más con salud sobre 85 %.',
    brief: 'El ciclo completo: unas cinco semanas. Avanza por días, mide y corrige solo cuando haga falta.',
    hint: 'Las dos primeras semanas casi no gastan agua. Desde la cuarta, revisa a diario: beben mucho y el pH se mueve más.',
    learn: 'La mayor parte del trabajo está al principio (preparar) y al final (seguir el ritmo de una planta grande).',
    setup: { water: 'blanda' }, ok: s => s.mass >= 150 && s.health > 0.85 },
];
const start = m => { const s = S.create(m.setup); m.tweak?.(s); s.hist = []; s.mission = { id: m.id, held: 0, done: false }; return s; };
const check = s => {
  const m = s.mission && M.find(x => x.id === s.mission.id);
  if (!m || s.mission.done) return false;
  s.mission.held = m.ok(s) ? s.mission.held + 1 : 0;
  return s.mission.done = s.mission.held >= m.hold;
};
export default { list: M, start, check };
