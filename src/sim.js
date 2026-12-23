// Motor del simulador hidropónico. Sin DOM: funciona en el navegador y en Node. Un paso = 1 hora.
//
// Es un modelo didáctico: la química del pH y el balance de masas son reales
// (simplificados); las tasas de crecimiento y daño están calibradas para dar
// órdenes de magnitud creíbles, no para predecir una cosecha.
import { SALES as SOLIDAS } from './nutricion.js';

// Rangos: [muerte, inicio óptimo, fin óptimo, muerte]
const CROPS = {
  lechuga:  { name: 'Lechuga',  ph: [3.8, 5.5, 6.3, 8.2], ec: [0.1, 0.8, 1.8, 4.0], ecRec: [1.2, 1.8], dli: [2, 12, 17, 35],  temp: [6, 17, 23, 34],  start: 3,  max: 220,  rgr: 0.22, water: 0.30, feed: 1.2 },
  albahaca: { name: 'Albahaca', ph: [3.8, 5.5, 6.3, 8.2], ec: [0.1, 0.9, 1.8, 4.5], ecRec: [1.0, 1.6], dli: [2, 12, 20, 40],  temp: [10, 19, 25, 35], start: 3,  max: 150,  rgr: 0.18, water: 0.35, feed: 1.3 },
  tomate:   { name: 'Tomate',   ph: [3.8, 5.5, 6.5, 8.3], ec: [0.2, 1.8, 4.0, 8.0], ecRec: [2.0, 4.0], dli: [4, 20, 30, 50],  temp: [8, 18, 25, 35],  start: 8,  max: 1500, rgr: 0.11, water: 1.60, feed: 2.4 },
  fresa:    { name: 'Fresa',    ph: [3.8, 5.5, 6.3, 8.0], ec: [0.1, 1.0, 2.2, 3.8], ecRec: [1.8, 2.2], dli: [3, 12, 20, 40],  temp: [5, 15, 22, 33],  start: 8,  max: 300,  rgr: 0.09, water: 0.40, feed: 1.5 },
};

// alk = alcalinidad en meq/L (1 meq/L = 50 mg/L como CaCO3); ec = sales propias del agua
const WATERS = {
  osmosis: { name: 'Ósmosis inversa', alk: 0.1, ec: 0.02, ph: 6.4 },
  blanda:  { name: 'Grifo blanda',    alk: 1.0, ec: 0.2,  ph: 7.3 },
  dura:    { name: 'Grifo dura',      alk: 4.0, ec: 0.7,  ph: 7.7 },
};

// --- Nutrientes uno a uno -------------------------------------------------
// s.E guarda los mg de cada uno en el tanque; el fósforo ya vive en s.P (mmol). La EC (s.N + s.R) sigue siendo el total que ve el medidor.
// POR_EC: ppm que hay por cada mS/cm en un A y B equilibrado (la receta de hojas, llevada a EC 1).
const POR_EC = { N: 125, P: 24.8, K: 175, Ca: 75, Mg: 20, Fe: .8 };
const IDS = Object.keys(POR_EC), P_MOL = 30.97;
// ppm por debajo de los que la planta empieza a pasar hambre. Umbrales didácticos, no de análisis.
const MINIMO = {
  lechuga:  { N: 60, P: 12, K: 80,  Ca: 35, Mg: 9,  Fe: .4 },
  albahaca: { N: 60, P: 12, K: 80,  Ca: 35, Mg: 9,  Fe: .4 },
  tomate:   { N: 80, P: 25, K: 110, Ca: 80, Mg: 20, Fe: .7 },
  fresa:    { N: 60, P: 15, K: 90,  Ca: 45, Mg: 12, Fe: .5 },
};
const EN_AGUA = { osmosis: {}, blanda: { Ca: 15, Mg: 3 }, dura: { Ca: 60, Mg: 12 } };   // ppm de la dureza
const SALES = { ...SOLIDAS, hierro: { nombre: 'Quelato de hierro', grado: '6 % Fe', pct: { Fe: 6 } } };
const ecIones = (K, Ca, Mg) => (K / 39.1 + Ca / 20.04 + Mg / 12.15) / 10;   // mg/L → mS/cm, por los cationes
const PESO_EC = (() => { const t = ecIones(POR_EC.K, POR_EC.Ca, POR_EC.Mg); return { K: ecIones(POR_EC.K, 0, 0) / t, Ca: ecIones(0, POR_EC.Ca, 0) / t, Mg: ecIones(0, 0, POR_EC.Mg) / t }; })();
const vacio = () => ({ N: 0, K: 0, Ca: 0, Mg: 0, Fe: 0 });
const lleno = () => Object.fromEntries(IDS.map(i => [i, 1]));

const PK_CO2 = 6.35, PK_P = 7.2;
const P_PER_EC = 0.8;     // mmol de fosfato por litro y por cada mS/cm de nutriente
const NUT_EC = 0.4;       // mS/cm·L que aporta 1 mL de A + 1 mL de B
const CO2_EQ = 0.03;      // mmol/L de CO2 disuelto en equilibrio con el aire
const BUF = 0.2;          // meq/L por punto de pH: raíces, quelatos y sustrato también amortiguan
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// Trapecio: 0 fuera de [a,d], 1 dentro de [b,c]
function fit(x, [a, b, c, d]) {
  if (x < b) return clamp((x - a) / (b - a), 0, 1);
  if (x > c) return clamp((d - x) / (d - c), 0, 1);
  return 1;
}

// Balance de carga. base = meq/L de base neta, ct = carbono inorgánico, p = fosfato (mmol/L).
// Buscamos el pH donde la base queda repartida entre bicarbonato, fosfato y OH-/H+.
function solvePH(base, ct, p) {
  let lo = 2, hi = 12;
  for (let i = 0; i < 40; i++) {
    const ph = (lo + hi) / 2;
    const b = ct / (1 + 10 ** (PK_CO2 - ph)) + p / (1 + 10 ** (PK_P - ph))
            + BUF * (ph - 6) - 1000 * 10 ** -ph + 1000 * 10 ** (ph - 14);
    if (b < base) lo = ph; else hi = ph;
  }
  return (lo + hi) / 2;
}

const carbonOf = w => w.alk * (1 + 10 ** (PK_CO2 - w.ph));
// Oxígeno disuelto en saturación (mg/L) a nivel del mar
const doSat = t => 14.652 - 0.41022 * t + 0.007991 * t * t - 0.000077774 * t * t * t;
const dliOf = (ppfd, hours) => ppfd * hours * 0.0036;

const DEFAULTS = {
  crop: 'lechuga', plants: 4, volume: 20, water: 'blanda', temp: 20,
  ppfd: 250, hours: 16, pump: true, mass: null, ec: 0, ph: null,
  auto: { on: false, ph: 5.9, band: 0.3, ml: 2, ec: 1.4, nut: 4, every: 6, fill: true },
};

function create(opts = {}) {
  const o = { ...DEFAULTS, ...opts, auto: { ...DEFAULTS.auto, ...opts.auto } };
  const s = {
    crop: o.crop, plants: o.plants, cap: o.volume, waterType: o.water, temp: o.temp,
    ppfd: o.ppfd, hours: o.hours, pump: o.pump, auto: o.auto,
    t: 0, W: 0, N: 0, R: 0, B: 0, C: 0, P: 0,
    E: vacio(), tej: lleno(),   // tej: reserva de cada nutriente dentro de la planta, de 0 a 1
    mass: o.mass ?? CROPS[o.crop].start, health: 1, roots: 1, DO: 8,
    used: { acid: 0, base: 0, nut: 0, water: 0, doses: 0 }, hist: [],
  };
  addWater(s, o.volume);
  s.used.water = 0;
  if (o.ec) addNutrient(s, Math.max(0, (o.ec - ec(s)) * s.W / NUT_EC));
  if (o.ph) setPH(s, o.ph);
  s.used = { acid: 0, base: 0, nut: 0, water: 0, doses: 0 };
  s.DO = targetDO(s);
  record(s);
  return s;
}

const ph = s => s.W < 0.05 ? 7 : solvePH(s.B / s.W, s.C / s.W, s.P / s.W);
const ec = s => s.W < 0.05 ? 0 : (s.N + s.R) / s.W;      // lo que ve el medidor
const feedEc = s => s.W < 0.05 ? 0 : s.N / s.W;          // lo que alimenta de verdad

// --- Acciones -----------------------------------------------------------
function addWater(s, liters, type = s.waterType) {
  const L = Math.min(liters, s.cap - s.W), w = WATERS[type];
  if (L <= 0) return 0;
  s.W += L; s.R += w.ec * L; s.B += (w.alk + BUF * (w.ph - 6)) * L; s.C += carbonOf(w) * L;
  for (const i in EN_AGUA[type]) s.E[i] += EN_AGUA[type][i] * L;
  s.used.water += L;
  return L;
}
function addNutrient(s, ml) {            // ml de A y otros tantos de B
  for (const i in s.E) s.E[i] += ml * NUT_EC * POR_EC[i];
  s.N += ml * NUT_EC; s.P += ml * NUT_EC * P_PER_EC; s.used.nut += ml;
}
function addSalt(s, id, g) {             // una sola sal, en gramos: 1 g al 1 % son 10 mg
  const mg = i => (SALES[id].pct[i] || 0) * 10 * g;
  for (const i in s.E) s.E[i] += mg(i);
  s.P += mg('P') / P_MOL; s.N += ecIones(mg('K'), mg('Ca'), mg('Mg'));
}
function addAcid(s, ml) { s.B -= ml; s.used.acid += ml; }               // 1 mL = 1 meq
function addBase(s, ml) { s.B += ml; s.R += ml * 0.07; s.used.base += ml; }
function drain(s, fraction) {
  for (const k of ['W', 'N', 'R', 'B', 'C', 'P']) s[k] *= 1 - fraction;
  for (const i in s.E) s.E[i] *= 1 - fraction;
}
function change(s) { drain(s, 1); addWater(s, s.cap); }
function setPH(s, target) {              // atajo para montar escenarios
  let lo = -200, hi = 200;
  const b0 = s.B;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; s.B = b0 + m; if (ph(s) < target) lo = m; else hi = m; }
}

// --- Factores -----------------------------------------------------------
function targetDO(s) {
  const sat = doSat(s.temp) * 0.92;
  if (s.pump) return sat;
  const density = s.mass * s.plants / Math.max(s.W, 1);
  return sat / (1 + density / 12);
}
const ppm = (s, i) => s.W < .05 ? 0 : (i === 'P' ? s.P * P_MOL : s.E[i]) / s.W;
// Lo que la raíz aprovecha de verdad: mucho potasio frente a magnesio o calcio los deja fuera
function util(s, i) {
  const x = ppm(s, i), k = ppm(s, 'K');
  return i === 'Mg' ? Math.min(x, x * 9.6 * x / Math.max(k, 1e-9)) : i === 'Ca' ? Math.min(x, x * 5 * x / Math.max(k, 1e-9)) : x;
}
// Análisis del agua, nutriente a nutriente
function analisis(s) {
  const c = CROPS[s.crop], p = ph(s);
  const filas = IDS.map(id => {
    const x = ppm(s, id), min = MINIMO[s.crop][id], max = POR_EC[id] * c.ec[2] * 1.4;
    const estado = x < min ? 'falta' : util(s, id) < min ? 'compite' : (id === 'Fe' || id === 'P') && p > c.ph[2] + .2 || (id === 'Ca' || id === 'Mg') && p < c.ph[1] - .2 ? 'bloqueado' : x > max ? 'sobra' : 'bien';
    return { id, ppm: x, min, max, estado, reserva: s.tej[id] };
  });
  if (filas.some(x => x.estado === 'compite')) filas.find(x => x.id === 'K').estado = 'frena';
  return filas;
}
// Tanques guardados antes de contar cada nutriente: se suponen equilibrados
function completar(s) {
  if (!s.E) {
    s.E = vacio(); s.tej = lleno();
    for (const i in s.E) s.E[i] = s.N * POR_EC[i] + (EN_AGUA[s.waterType][i] || 0) * s.W;
  }
  return s;
}
function factors(s) {
  const c = CROPS[s.crop], total = ec(s), feed = feedEc(s);
  const low = fit(feed, [c.ec[0], c.ec[1], 99, 100]), high = fit(total, [-2, -1, c.ec[2], c.ec[3]]);
  return {
    ph: fit(ph(s), c.ph), ec: Math.min(low, high), temp: fit(s.temp, c.temp),
    oxygen: fit(s.DO, [1.5, 5, 99, 100]), light: fit(dliOf(s.ppfd, s.hours), c.dli),
    water: s.W < s.cap * 0.05 ? 0 : 1,
    nut: Math.min(1, Math.min(...IDS.map(i => s.tej[i])) / .75),
  };
}

// --- Paso de una hora ---------------------------------------------------
function step(s) {
  const c = CROPS[s.crop], dt = 1 / 24;
  if (s.auto.on && s.t % s.auto.every === 0) autopilot(s);

  const f = factors(s), alive = s.health > 0;
  const dli = dliOf(s.ppfd, s.hours);

  // 1. Transpiración: el agua sale, las sales solo si la planta las absorbe
  let drink = 0;
  if (alive) {
    const size = (s.mass / c.max) ** 0.7;
    const climate = clamp(dli / c.dli[1], 0.25, 1.6) * clamp(1 + (s.temp - 20) * 0.04, 0.5, 1.7);
    drink = Math.min(c.water * size * climate * s.roots * s.plants * dt, s.W);
  }
  drink = Math.min(drink + 0.0004 * s.cap * dt, s.W);    // evaporación
  const conc = feedEc(s);
  const eaten = Math.min(drink * c.feed * (conc / (conc + 0.3)) * 1.2 * Math.min(1, f.oxygen + 0.2), s.N * 0.5);
  const pNow = ph(s);
  if (s.N > 0) {
    const pOut = s.P * eaten / s.N;
    s.P -= pOut; s.B -= pOut / (1 + 10 ** (PK_P - pNow));
  }
  // Cada nutriente sale en la proporción de la receta mientras quede; si falta uno, también se absorbe menos del total
  const parte = {};
  for (const i in s.E) {
    const quiere = eaten * POR_EC[i], hay = Math.min(1, ppm(s, i) / (.25 * MINIMO[s.crop][i]));
    const toma = Math.min(quiere * hay, s.E[i] * .5);
    parte[i] = quiere ? toma / quiere : 1; s.E[i] -= toma;
  }
  s.N -= eaten * (parte.K * PESO_EC.K + parte.Ca * PESO_EC.Ca + parte.Mg * PESO_EC.Mg); s.W -= drink;
  s.B += eaten * 0.5;                    // nitrato dentro, OH-/HCO3- fuera: el pH sube

  // 2. CO2: la solución se equilibra con el aire (por eso el pH "rebota")
  if (s.W > 0.05) {
    const eq = CO2_EQ * (1 + 10 ** (clamp(ph(s), 3, 8.6) - PK_CO2)) * s.W;
    s.C += (eq - s.C) * (s.pump ? 0.12 : 0.02);
  }

  // 3. Oxígeno y raíces
  s.DO += (targetDO(s) - s.DO) * 0.3;
  let rootD = 0.04;
  if (s.DO < 4) rootD = -(4 - s.DO) * 0.05 * (s.temp > 24 ? 2 : 1);
  else if (s.temp > 27) rootD = -0.05;
  if (pNow < 4.5) rootD = Math.min(rootD, -(4.5 - pNow) * 0.2);
  s.roots = clamp(s.roots + rootD * dt, 0.05, 1);

  // Reservas: bajan y suben en días, por eso el síntoma llega tarde y la mejora también
  if (alive) for (const i of IDS) s.tej[i] += (clamp(util(s, i) / MINIMO[s.crop][i], 0, 1) - s.tej[i]) * .3 * dt;

  // 4. Crecimiento (ley del mínimo de Liebig) y salud
  if (alive) {
    const worst = Math.min(f.ph, f.ec, f.temp, f.oxygen, f.water, f.nut, s.roots * 1.25);
    if (worst < 0.55) s.health -= (0.55 - worst) * 0.45 * dt;
    else s.health += 0.08 * worst * dt;
    if (!f.water) s.health -= 0.8 * dt;
    s.health = clamp(s.health, 0, 1);
    s.mass += c.rgr * s.mass * (1 - s.mass / (c.max * 1.02)) * Math.min(worst, 1) * f.light * s.health * dt;
  }
  s.t++;
  record(s);
}

// Controlador todo/nada con banda muerta. Editable desde la interfaz.
function autopilot(s) {
  const a = s.auto;
  if (a.fill && s.W < s.cap * 0.98) addWater(s, s.cap);
  if (a.nut > 0 && ec(s) < a.ec - 0.1) { addNutrient(s, a.nut); s.used.doses++; }
  const p = ph(s);
  if (p > a.ph + a.band) { addAcid(s, a.ml); s.used.doses++; }
  else if (p < a.ph - a.band) { addBase(s, a.ml); s.used.doses++; }
}

function record(s) {
  if (s.t % 2) return;
  s.hist.push({ t: s.t, ph: +ph(s).toFixed(2), ec: +ec(s).toFixed(2), mass: +s.mass.toFixed(1) });
  if (s.hist.length > 1100) s.hist.shift();
}

function inRange(s) {
  const c = CROPS[s.crop], p = ph(s), e = ec(s);
  return { ph: p >= c.ph[1] && p <= c.ph[2], ec: e >= c.ec[1] && e <= c.ec[2] };
}

const SINTOMAS = {
  N: ['Hojas de abajo amarillas', 'Se aclaran enteras y la planta crece poco. Es un nutriente móvil: lo está sacando de las hojas viejas.'],
  P: ['Hojas viejas oscuras y moradas', 'La planta se queda pequeña y las hojas de abajo toman un tono morado. También es móvil.'],
  K: ['Bordes quemados en las hojas viejas', 'El daño empieza abajo y por el borde. Es móvil: la planta lo retira de las hojas viejas.'],
  Ca: ['Puntas quemadas en las hojas nuevas', 'Lo nuevo nace dañado y lo viejo sigue sano. Es inmóvil: no se puede mover de una hoja a otra.'],
  Mg: ['Hojas viejas amarillas con nervios verdes', 'El amarillo aparece abajo y entre los nervios. Es móvil y va en el centro de la clorofila.'],
  Fe: ['Hojas nuevas amarillas con nervios verdes', 'El amarillo aparece arriba y entre los nervios. Es inmóvil: lo nuevo se queda sin él.'],
};

// Qué se ve en la planta y por qué. Devuelve los problemas de mayor a menor.
function diagnose(s) {
  const c = CROPS[s.crop], f = factors(s), p = ph(s), out = [];
  const add = (id, sev, title, why, fix) => out.push({ id, sev, title, why, fix });
  if (s.health <= 0) return [{ id: 'dead', sev: 1, title: 'La planta ha muerto', why: 'Pasó demasiado tiempo fuera de rango.', fix: 'Deshaz unos pasos o reinicia, y mira en las gráficas qué se salió primero.' }];
  if (!f.water) add('dry', 1, 'Depósito casi vacío', 'Sin agua no hay transporte: la planta se marchita en horas.', 'Rellena ya.');
  if (f.ph < 1) p > c.ph[2]
    ? add('phHigh', 1 - f.ph, 'pH alto', 'Hierro, manganeso y fósforo dejan de estar disponibles. Las hojas nuevas amarillean entre los nervios aunque haya nutrientes en el agua.', 'Añade pH− poco a poco y vuelve a medir.')
    : add('phLow', 1 - f.ph, 'pH bajo', 'Calcio y magnesio se absorben mal y la acidez daña la raíz.', 'Añade un poco de pH+, o agua nueva si tiene alcalinidad.');
  if (f.ec < 1) ec(s) > c.ec[2]
    ? add('ecHigh', 1 - f.ec, 'EC alta', 'Hay tantas sales que a la raíz le cuesta absorber agua. Los bordes de las hojas se queman.', 'Diluye: vacía una parte y rellena con agua.')
    : add('ecLow', 1 - f.ec, 'Falta nutriente', ec(s) - feedEc(s) > 0.4
        ? 'Tu medidor marca EC, pero buena parte son sales propias del agua dura, no alimento.'
        : 'La planta recicla el nitrógeno de las hojas viejas: amarillean las de abajo.', 'Añade A y B en partes iguales.');
  // Solo el síntoma: qué falta y por qué lo dice el análisis. Con la EC baja ya avisa «Falta nutriente».
  for (const i of IDS) if (s.tej[i] < .8 && s.tej[i] < f.ec) add('def-' + i, 1 - s.tej[i], ...SINTOMAS[i], 'Abre el análisis del agua antes de añadir nada: puede faltar, o estar y no entrar.');
  if (f.oxygen < 1) add('oxygen', 1 - f.oxygen, 'Poco oxígeno en la raíz', 'La raíz respira. Sin oxígeno se vuelve marrón, blanda, y deja de absorber.', s.pump ? 'Baja la temperatura del agua.' : 'Enciende el aireador.');
  if (f.temp < 1) add('temp', 1 - f.temp, s.temp > 20 ? 'Solución caliente' : 'Solución fría', s.temp > 20 ? 'El agua caliente guarda menos oxígeno y favorece la pudrición de raíz.' : 'El frío frena la absorción y el crecimiento.', 'Acércala a 18–22 °C.');
  if (f.light < 1) dliOf(s.ppfd, s.hours) < c.dli[1]
    ? add('lightLow', (1 - f.light) * 0.5, 'Poca luz', 'Está sana, pero crece despacio y estirada: la luz es el combustible.', 'Sube intensidad u horas.')
    : add('lightHigh', (1 - f.light) * 0.5, 'Demasiada luz', 'Crece más rápido de lo que transporta calcio y se queman las puntas.', 'Baja intensidad u horas.');
  if (s.roots < 0.75) add('roots', 1 - s.roots, 'Raíces dañadas', 'El daño de raíz tarda días en repararse aunque ya hayas corregido la causa.', 'Mantén todo estable y espera.');
  return out.sort((a, b) => b.sev - a.sev);
}

const clone = s => JSON.parse(JSON.stringify(s));

export default { SALES, addSalt, ppm, analisis, completar, CROPS, WATERS, BUF, NUT_EC, P_PER_EC, create, step, ph, ec, feedEc, addWater, addNutrient, addAcid, addBase,
  drain, change, factors, diagnose, inRange, dliOf, doSat, solvePH, carbonOf, clone, fit, clamp };
