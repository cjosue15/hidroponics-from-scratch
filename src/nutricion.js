// Cuentas de fertilizantes, sin DOM. Todo en ppm (mg/L) y en forma elemental: P y K, no P2O5 ni K2O.
export const NUTRIENTES = ['N', 'P', 'K', 'Ca', 'Mg'];

// Las etiquetas declaran óxidos: esta es la fracción que es el elemento
export const OXIDO = { P: 0.4364, K: 0.8301, Ca: 0.7147, Mg: 0.603 };

const hojas = { N: 150, P: 31, K: 210, Ca: 90, Mg: 24 };
export const RECETAS = {
  lechuga: { nombre: 'Lechuga y hierbas', fuente: 'Penn State, solución Sonneveld modificada',
    etapas: { hojas: { nombre: 'Crecimiento de hojas', ppm: hojas } } },
  tomate: { nombre: 'Tomate', fuente: 'Universidad de Florida; la última, Universidad de Arizona',
    etapas: {
      inicio: { nombre: 'Del trasplante al 2.º racimo', ppm: { N: 80, P: 50, K: 120, Ca: 150, Mg: 40 } },
      cuaje: { nombre: 'Del 3.º al 5.º racimo', ppm: { N: 120, P: 50, K: 150, Ca: 150, Mg: 50 } },
      fruto: { nombre: 'Desde el 5.º racimo, clima cálido', ppm: { N: 150, P: 50, K: 200, Ca: 150, Mg: 50 } },
      carga: { nombre: 'Receta alta para tomate', ppm: { N: 200, P: 50, K: 360, Ca: 185, Mg: 45 } },
    } },
  pepino: { nombre: 'Pepino', fuente: 'Universidad de Arizona; la suave, Universidad de Alaska',
    etapas: { planta: { nombre: 'Planta establecida', ppm: { N: 230, P: 40, K: 315, Ca: 175, Mg: 42 } },
      suave: { nombre: 'Planta joven, receta más suave', ppm: { N: 168, P: 36, K: 200, Ca: 148, Mg: 25 } } } },
};
export const objetivo = (cultivo, etapa, plantula = false) =>
  Object.fromEntries(Object.entries(RECETAS[cultivo].etapas[etapa].ppm).map(([k, v]) => [k, plantula ? v / 2 : v]));

// % en peso, ya en forma elemental
export const SALES = {
  nitratoCa: { nombre: 'Nitrato de calcio', grado: '15.5-0-0, 19 % Ca', vaso: 'A', pct: { N: 15.5, Ca: 19 } },
  nitratoK: { nombre: 'Nitrato de potasio', grado: '13-0-44', vaso: 'A', pct: { N: 13, K: 44 * OXIDO.K } },
  fosfatoK: { nombre: 'Fosfato monopotásico', grado: '0-52-34', vaso: 'B', pct: { P: 52 * OXIDO.P, K: 34 * OXIDO.K } },
  sulfatoMg: { nombre: 'Sulfato de magnesio', grado: 'sal de Epsom, 9.8 % Mg', vaso: 'B', pct: { Mg: 9.8 } },
  sulfatoK: { nombre: 'Sulfato de potasio', grado: '0-0-50', vaso: 'B', pct: { K: 50 * OXIDO.K } },
};

const num = v => Math.max(0, Number(v) || 0);
// 1 g/L al 1 % son 10 ppm
export const ppmDe = (pct, gPorL) => Object.fromEntries(NUTRIENTES.map(n => [n, num(pct[n]) * 10 * gPorL]));
export const sumar = (...xs) => Object.fromEntries(NUTRIENTES.map(n => [n, xs.reduce((a, x) => a + num(x[n]), 0)]));

// Números de la etiqueta → % de cada elemento. `caMgOxido`: la etiqueta da CaO y MgO
export const deEtiqueta = (e, caMgOxido = false) => ({
  N: num(e.N), P: num(e.P) * OXIDO.P, K: num(e.K) * OXIDO.K,
  Ca: num(e.Ca) * (caMgOxido ? OXIDO.Ca : 1), Mg: num(e.Mg) * (caMgOxido ? OXIDO.Mg : 1),
});

// EC aproximada: miliequivalentes de cationes entre 10. No cuenta amonio, sodio ni micronutrientes.
export const ecDe = p => (p.K / 39.1 + p.Ca / 20.04 + p.Mg / 12.15) / 10;

// Sales por separado, en el orden de la lección: la que solo tiene una fuente va primero.
// Con estas cinco sales no siempre se clava todo; nunca se pasa del objetivo de N ni de K.
export function conSales(meta, agua = {}) {
  const falta = Object.fromEntries(NUTRIENTES.map(n => [n, Math.max(0, meta[n] - num(agua[n]))])), g = {};
  const poner = (id, ...limites) => {
    const pct = SALES[id].pct;
    g[id] = Math.max(0, Math.min(...limites.map(n => falta[n] / (pct[n] * 10))));
    for (const n in pct) falta[n] = Math.max(0, falta[n] - pct[n] * 10 * g[id]);
  };
  poner('nitratoCa', 'Ca', 'N'); poner('fosfatoK', 'P', 'K'); poner('nitratoK', 'N', 'K'); poner('sulfatoK', 'K'); poner('sulfatoMg', 'Mg');
  return { gPorL: g, ppm: sumar(...Object.entries(g).map(([id, x]) => ppmDe(SALES[id].pct, x))) };
}

// Botes A y B a partes iguales, dosificados para llegar al N de la receta. `densidad` en kg/L (1 si es polvo).
export function conAB(meta, a, b, agua = {}) {
  const juntos = sumar(a, b), gPorL = juntos.N > 0 ? Math.max(0, meta.N - num(agua.N)) / (juntos.N * 10) : 0;
  return { gPorL, ppm: ppmDe(juntos, gPorL) };
}

export const estado = (v, meta) => { const r = v / meta; return r < .8 ? 'poco' : r > 1.25 ? 'mucho' : 'bien'; };
