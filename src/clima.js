// Clima de un invernadero ventilado de 2 × 3 m: calor a mediodía y humedad de madrugada. Sin DOM.
// Balance de calor y de vapor en régimen estable. Aproximación didáctica, no sirve para calcular uno real.
export const SUELO = 6, VOLUMEN = 13.5;               // m² y m³
export const LADO = 4.8, SALIDA = 1.5;                // m² que se pueden abrir en cada lado largo y en el techo
export const FRENO = .4;                              // aire que deja pasar la malla fina (INIA Chile: quita cerca del 60 %)
const RENOVAR = VOLUMEN / 60;                         // extractor: una renovación por minuto, en m³/s
const PIERDE = 150;                                   // W/K que se van por el plástico

// Mediodía y madrugada. t y hr: aire de fuera. sol: W/m². luz: DLI de fuera. Sol, luz y humedad de madrugada son supuestos
export const ESTACIONES = {
  verano: { nombre: 'Verano', dia: { t: 28, sol: 850 }, noche: { t: 21, hr: 88 }, luz: 45 },
  invierno: { nombre: 'Invierno', dia: { t: 19, sol: 300 }, noche: { t: 15, hr: 95 }, luz: 20 },
};
export const VIENTOS = { calma: ['Sin viento', .1], brisa: ['Brisa', 1.1], fuerte: ['Viento', 3] };   // m/s
export const VENTILADORES = { no: 'Apagado', saca: 'Saca aire', mueve: 'Mueve el aire' };
export const BASE = { estacion: 'verano', lados: 10, techo: 30, malla: true, sombra: 0, viento: 'brisa', ventilador: 'no' };

// Vapor que cabe en el aire, en g/m³
export const cabe = t => 216.7 * 6.112 * Math.exp(17.62 * t / (243.12 + t)) / (273.15 + t);

// Aire que se renueva, en m³/s. dt: cuánto más caliente está dentro
export function caudal(o, dt, viento = VIENTOS[o.viento][1]) {
  const f = o.malla ? FRENO : 1, lado = LADO * o.lados / 100 * f, techo = SALIDA * o.techo / 100 * f;
  const serie = (a, b) => a && b ? 1 / Math.hypot(1 / a, 1 / b) : 0;
  const porViento = .45 * serie(lado, lado + techo) * viento;             // entra por un lado, sale por el otro y por arriba
  const porCalor = .6 * serie(2 * lado, techo) * Math.sqrt(2 * 9.81 * 1.3 * Math.max(0, dt) / 300);
  const extractor = o.ventilador === 'saca' ? RENOVAR * Math.min(1, (2 * lado + techo) / .4) : 0;
  return { viento: porViento, calor: porCalor, total: Math.hypot(porViento, porCalor, extractor) + .002 };
}

export function mediodia(o) {
  const e = ESTACIONES[o.estacion], calor = e.dia.sol * SUELO * .8 * .7 * (1 - o.sombra / 200);   // la sombra quita de calor la mitad de su porcentaje
  let lo = 0, hi = 60;
  for (let i = 0; i < 40; i++) { const dt = (lo + hi) / 2; if (calor > dt * (PIERDE + 1200 * caudal(o, dt).total)) lo = dt; else hi = dt; }
  const q = caudal(o, lo);
  return { fuera: e.dia.t, t: e.dia.t + lo, sube: lo, q, renueva: q.total * 60 / VOLUMEN, luz: e.luz * .8 * (1 - o.sombra / 100) };
}

export function madrugada(o) {
  const { t, hr } = ESTACIONES[o.estacion].noche;
  const q = caudal(o, .3, VIENTOS[o.viento][1] / 2);                      // de noche sopla menos
  const vapor = cabe(t) * hr / 100 + .017 / q.total;                      // lo de fuera más lo que sueltan las plantas
  const hoja = t - (o.ventilador === 'mueve' ? .2 : 1), techo = t - .5;   // la hoja quieta se enfría más que el aire
  return { fuera: t, t, hrFuera: hr, hr: Math.min(100, vapor / cabe(t) * 100), gotea: vapor > cabe(techo), moja: vapor > cabe(hoja), q, renueva: q.total * 60 / VOLUMEN };
}

export function leer(o, momento) {
  if (momento === 'noche') {
    const r = madrugada(o);
    if (r.gotea) return { id: 'gotea', titulo: 'El techo gotea', texto: 'Las plantas sueltan agua y casi no sale. Al tocar el plástico frío se vuelve gotas y moja las hojas. Deja una abertura también de noche.' };
    if (r.moja) return { id: 'moja', titulo: 'Las hojas se mojan', texto: `Fuera ya hay un ${r.hrFuera} % de humedad, así que abrir más seca poco. Pon un ventilador que mueva el aire entre las plantas.` };
    return { id: 'bien', titulo: 'Hojas secas', texto: r.hrFuera > 90 ? 'La humedad sigue alta porque también lo está fuera, pero el aire se mueve y las hojas no se mojan.' : 'El vapor de las plantas sale y no se condensa. Déjalo así toda la noche.' };
  }
  const r = mediodia(o);
  if (r.sube > 4.5) return { id: 'encerrado', titulo: 'El calor no sale', texto: r.q.viento < .1 && o.lados >= 60 ? (o.ventilador === 'saca' ? 'El extractor ayuda, pero no basta sin viento. Añade sombra por fuera.' : 'Las aberturas están bien, pero no hay viento. Un ventilador que saque aire ayuda en estas horas.') : 'Dentro hace mucho más calor que fuera. Abre más los lados: la malla frena buena parte del aire.' };
  if (r.luz < 12) return { id: 'oscuro', titulo: 'Falta luz', texto: 'La temperatura está bien, pero la lechuga necesita un DLI de 12 o más. Quita sombra.' };
  if (r.t > 32) return { id: 'caliente', titulo: 'Casi, pero aún hace calor', texto: 'El cherry cuaja mal por encima de 32 °C. Suma lo que te quede: más abertura, sombra por fuera o un extractor.' };
  return { id: 'bien', titulo: 'Respira bien', texto: `Está solo ${r.sube.toFixed(1)} °C por encima de la calle. Ventilando no bajarás de la temperatura de fuera.` };
}

export const DECISIONES = ['Abrir más los lados', 'Poner sombra', 'Quitar la sombra', 'Mover el aire', 'Sacar aire con un ventilador'];
export const CASOS = [
  { o: { ...BASE, lados: 10, techo: 100 }, momento: 'dia', texto: 'Mediodía de febrero, con brisa. El techo está abierto del todo y los lados tienen una rendija con malla fina. Dentro hay más de 35 °C.', correcta: 0, porque: 'El aire sale por donde puede entrar. Con una rendija abajo, la abertura del techo casi no trabaja.' },
  { o: { ...BASE, lados: 90, techo: 100, viento: 'fuerte' }, momento: 'dia', texto: 'Mediodía de febrero, con viento y todo abierto. Dentro hay casi la misma temperatura que fuera, pero el sol pega fuerte y las hojas se doblan.', correcta: 1, porque: 'Ventilar ya no puede dar más: el límite es el aire de la calle. La sombra por fuera reduce el sol que calienta las hojas.' },
  { o: { ...BASE, estacion: 'invierno', lados: 50, techo: 50, sombra: 50 }, momento: 'dia', texto: 'Agosto, tres semanas de cielo gris. Sigue puesta la malla de sombra del verano y las lechugas crecen altas y pálidas.', correcta: 2, porque: 'En invierno falta luz, no sobra calor. Quita la sombra y, si aún no llega, añade una lámpara.' },
  { o: { ...BASE, estacion: 'invierno', lados: 60, techo: 60 }, momento: 'noche', texto: 'Madrugada de garúa. Los lados están abiertos y fuera hay un 95 % de humedad. Las hojas amanecen mojadas.', correcta: 3, porque: 'El aire de fuera viene casi lleno de agua y abrir más no seca. Moverlo evita que la hoja se enfríe y se moje.' },
  { o: { ...BASE, lados: 100, techo: 100, viento: 'calma', sombra: 50 }, momento: 'dia', texto: 'Mediodía de febrero sin nada de viento. Todo está abierto y hay sombra, pero el calor se queda dentro.', correcta: 4, porque: 'Sin viento, el aire caliente sube con poca fuerza y la malla lo frena. Un extractor renueva el aire durante esas horas.' },
];
