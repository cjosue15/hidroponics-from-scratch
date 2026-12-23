// Riego por goteo de un balde con sustrato: cuánto sale por el agujero y con qué EC. Sin DOM.
// Volúmenes en L al día por balde, EC en mS/cm. Aproximación didáctica: lo que se ve tras unos días con el mismo riego.
export const GOTERO = 4, DEPOSITO = 40, BALDES = 2;   // L/h, L
export const META = [.1, .2];                         // parte de lo regado que debe salir (UF/IFAS)

// bebe: con clima templado. reserva: lo que la raíz alcanza a tomar entre dos riegos. ec: punto de partida
export const PLANTAS = {
  cherry: { nombre: 'Cherry', meta: 'del 10 al 15 %', joven: { bebe: .4, reserva: .15, ec: 1.4 }, adulta: { bebe: 1.4, reserva: .35, ec: 1.8 } },
  pepino: { nombre: 'Pepino', meta: 'cerca del 20 %', joven: { bebe: .45, reserva: .15, ec: 1.5 }, adulta: { bebe: 4, reserva: .35, ec: 2.2 } },
};
export const ETAPAS = { joven: 'Recién pasada', adulta: 'Con fruto' };
export const CLIMAS = { fresco: ['Fresco', .7], templado: ['Templado', 1], caluroso: ['Caluroso', 1.4] };

// caudal: 1 es un gotero limpio; .3, uno casi atascado
export function regar({ cultivo, etapa, clima, riegos, minutos, ec }, caudal = 1) {
  const p = PLANTAS[cultivo][etapa], pide = p.bebe * CLIMAS[clima][1];
  const porRiego = minutos / 60 * GOTERO * caudal, pideRiego = pide / riegos;
  const toma = Math.min(pideRiego, p.reserva, porRiego), aplicado = porRiego * riegos, bebido = toma * riegos;
  const sale = Math.max(0, aplicado - bebido), parte = sale / aplicado, seco = sale < .01;
  // La planta se lleva una solución parecida a su receta; lo que no toma se concentra en lo que sale
  const comida = p.ec * .97 + .6 * (ec - p.ec);
  const ecSale = seco ? null : Math.min(9, Math.max(.3, (ec - (1 - parte) * comida) / parte));
  const sed = toma >= pideRiego - 1e-9 ? '' : porRiego < Math.min(pideRiego, p.reserva) ? 'corto' : 'espaciado';
  return { aplicado, bebido, pide, sale, parte: seco ? 0 : parte, ecSale, sed };
}

// Diferencia entre la EC que sale y la que entra → qué significa. Cortes de 1 y 3 de UF/IFAS; el de 0.5, del curso
export function nivelEc(dif) {
  if (dif < -1) return 'baja';
  if (dif <= .5) return 'bien';
  if (dif < 1) return 'vigilar';
  return dif < 3 ? 'alta' : 'lavar';
}

export function leer(o, r) {
  const n = r.ecSale === null ? '' : nivelEc(+(r.ecSale - o.ec).toFixed(2)), pct = Math.round(r.parte * 100);
  if (r.sed === 'espaciado') return { id: 'espaciado', titulo: 'Riegos muy separados', texto: 'La perlita guarda poca agua y la planta pasa sed entre un riego y otro, aunque salga drenaje. Reparte la misma agua en más riegos.' };
  if (r.ecSale === null) return { id: 'seco', titulo: 'No sale nada', texto: 'La planta puede estar pasando sed y las sales se quedan dentro. Alarga los riegos hasta que salga drenaje.' };
  if (n === 'lavar') return { id: 'lavar', titulo: 'Demasiadas sales', texto: 'Sale con 3 puntos o más que la entrada. Haz un lavado con agua sola y vuelve a una solución más suave, con más drenaje.' };
  if (r.parte < META[0]) return { id: 'poco', titulo: `Sale poco: ${pct} %`, texto: 'Con tan poco drenaje las sales se acumulan. Riega un poco más.' };
  if (n === 'alta') return { id: 'alta', titulo: 'Se acumulan sales', texto: 'Sale con 1 punto o más que la entrada. Riega algo más y baja la EC del depósito.' };
  if (r.parte > META[1] + 1e-9) return { id: 'mucho', titulo: `Sale demasiado: ${pct} %`, texto: 'La planta tiene agua, pero estás tirando solución. Acorta los riegos.' };
  if (n === 'baja') return { id: 'baja', titulo: 'Entra poca comida', texto: 'Sale mucho más floja que la entrada: la planta se lleva casi todo. Revisa la mezcla del depósito y sube la EC poco a poco.' };
  if (n === 'vigilar') return { id: 'vigilar', titulo: 'Bien, pero vigila', texto: 'El volumen es correcto y la EC sale algo alta. Mídela otra vez en unos días; si sigue subiendo, riega más seguido.' };
  return { id: 'bien', titulo: 'Riego ajustado', texto: 'Sale lo justo y con una EC parecida a la de entrada. Vuelve a medir cuando cambie el clima o crezca la planta.' };
}

// Dos baldes con el mismo riego deben drenar parecido
export const distintos = (a, b) => Math.abs(a.sale - b.sale) > .15 * Math.max(a.aplicado, b.aplicado) / 2;

export const DECISIONES = ['Regar más', 'Regar menos', 'Bajar la EC y regar algo más', 'Hacer un lavado', 'Revisar el gotero'];
// baldes: [% que sale, EC que sale, ¿mustia?]. entra: EC del depósito
export const LECTURAS = [
  { cultivo: 'cherry', entra: 1.8, baldes: [[4, 2.5], [3, 2.6]], texto: 'Cherry con fruto. Entra con EC 1.8. De cada litro que riegas salen unos 35 ml, con EC 2.5.', correcta: 0, porque: 'Sale cerca del 4 %, y conviene del 10 al 15 %. La EC sube porque falta drenaje. Empieza por el volumen.' },
  { cultivo: 'pepino', entra: 2.2, baldes: [[19, 2.5], [2, 3, true]], texto: 'Dos pepinos con el mismo riego. Uno drena el 19 %; el otro, el 2 %, y tiene las hojas caídas.', correcta: 4, porque: 'El depósito y el horario son los mismos. Lo que cambia es lo que llega a ese balde: mide su gotero con una jarra.' },
  { cultivo: 'cherry', entra: 1.4, baldes: [[45, 1.4], [44, 1.4]], texto: 'Semana fresca y nublada. Entra con EC 1.4 y sale casi la mitad de lo que riegas, también con EC 1.4.', correcta: 1, porque: 'La planta bebe menos con frío y poca luz. No pasa sed ni acumula sales: solo estás tirando solución.' },
  { cultivo: 'pepino', entra: 2.4, baldes: [[18, 4], [17, 4.1]], texto: 'Pepino con fruto. Entra con EC 2.4. Drena el 18 %, con EC 4. La semana pasada era 3.4.', correcta: 2, porque: 'El volumen está bien, pero la EC sale 1.6 puntos más alta y va subiendo. La solución es demasiado fuerte para lo que bebe.' },
  { cultivo: 'pepino', entra: 2, baldes: [[12, 5.6], [11, 5.5]], texto: 'Pepino con bordes de hoja quemados. Entra con EC 2 y sale con 5.6. Nadie midió el drenaje en un mes.', correcta: 3, porque: 'Son más de 3 puntos de diferencia. Lava con agua sola y vuelve a la solución normal o a una más suave; no sigas solo con agua.' },
];
