// Hidráulica de un circuito NFT con recirculación. Sin DOM.
// Caudales en L/min, alturas en m de columna de agua, diámetros interiores en mm.

// Bombas genéricas: caudal sin altura (L/h), altura máxima (m) y consumo aproximado (W)
export const BOMBAS = {
  mini:    { name: '400 L/h, 0.7 m', q: 400, h: 0.7, w: 5 },
  pequena: { name: '800 L/h, 1.5 m', q: 800, h: 1.5, w: 15 },
  media:   { name: '1500 L/h, 2.2 m', q: 1500, h: 2.2, w: 28 },
  grande:  { name: '3000 L/h, 3.2 m', q: 3000, h: 3.2, w: 55 },
};
export const BASE = { pump: 'pequena', on: true, height: 1.2, length: 3, dia: 16, valve: 100, channels: 4, chLen: 2, slope: 2.5, ret: 32, tank: 40, dirt: 0, clog: 0 };

const G = 9.81, NU = 1e-6;                       // gravedad y viscosidad del agua a 20 °C
const area = mm => Math.PI * (mm / 1000) ** 2 / 4;

// Altura que aún entrega la bomba a un caudal dado (curva parabólica típica)
export const pumpHead = (p, q) => p.h * (1 - (q * 60 / p.q) ** 2);

// Pérdidas: Darcy-Weisbach en el tubo, más codos, válvula y filtro
export function friction(o, q) {
  if (q <= 0) return 0;
  const v = q / 60000 / area(o.dia), D = o.dia / 1000, re = v * D / NU;
  const f = re < 2300 ? 64 / re : 0.316 / re ** 0.25;
  const k = 4 + 1.5 / (o.valve / 100) ** 3 + 2 / (1 - o.dirt / 100) ** 3;
  return (f * o.length / D + k) * v * v / (2 * G);
}
// Retorno por gravedad a medio llenar, con un 2 % de caída (fórmula de Manning)
export const returnCapacity = o => {
  const D = o.ret / 1000;
  return area(o.ret) / 2 * (1 / 0.01) * (D / 4) ** (2 / 3) * Math.sqrt(0.02) * 60000 * (1 - o.clog / 100);
};

export function solve(opts) {
  const o = { ...BASE, ...opts }, p = BOMBAS[o.pump];
  let q = 0;
  if (o.on && p.h > o.height) {                  // punto donde bomba y circuito se igualan
    let lo = 0, hi = p.q / 60;
    for (let i = 0; i < 50; i++) { q = (lo + hi) / 2; if (pumpHead(p, q) > o.height + friction(o, q)) lo = q; else hi = q; }
  }
  const per = q / o.channels, cap = returnCapacity(o);
  const back = o.channels * o.chLen * 0.1 * 0.004 * 1000 + area(o.dia) * o.length * 1000;   // película + manguera
  return { q, per, cap, back, friction: friction(o, q), speed: q / 60000 / area(o.dia), kwh: p.w * 24 * 30 / 1000, turns: q * 60 / o.tank, issues: check(o, p, q, per, cap) };
}

function check(o, p, q, per, cap) {
  const out = [], add = (id, title, text) => out.push({ id, title, text });
  if (!o.on) { add('off', 'Bomba parada', 'La película de agua se escurre y las raíces quedan al aire. Con calor hay daño en poco tiempo: por eso NFT necesita alarma y bomba de repuesto.'); return out; }
  if (p.h <= o.height) { add('head', 'El agua no llega arriba', `Esta bomba empuja hasta ${p.h} m y tú le pides ${o.height} m. Baja los canales o elige una bomba con más altura máxima.`); return out; }
  if (q > cap) add('overflow', 'El retorno se desborda', `Entran ${q.toFixed(1)} L/min y el retorno evacúa ${cap.toFixed(1)}. Usa un tubo de retorno más ancho${o.clog ? ' y límpialo' : ''}: el agua acabará en el suelo.`);
  if (per < 1) add('low', 'Llega poca agua', `Cada canal recibe ${per.toFixed(1)} L/min y conviene de 1 a 2. ${o.dirt ? 'Limpia el filtro. ' : ''}Prueba una manguera más ancha antes que una bomba mayor.`);
  if (per > 2) add('high', 'Demasiado caudal', `Cada canal recibe ${per.toFixed(1)} L/min. Cierra un poco la válvula: con más de 2 la película se vuelve honda y la raíz respira peor.`);
  if (o.slope < 2) add('flat', 'Pendiente escasa', 'Por debajo del 2 % se forman charcos sin oxígeno. Levanta el extremo de entrada.');
  return out;
}
