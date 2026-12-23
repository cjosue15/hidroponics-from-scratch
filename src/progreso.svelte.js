// Progreso guardado en el navegador. La clave y el formato son los de la primera versión del curso.
const KEY = 'hidroponia-v1';
const vacio = () => ({ quiz: {}, done: {}, mat: {}, cir: {}, bal: {}, sim: null });
let memoria = null;   // respaldo si el navegador no deja guardar

export const progreso = $state({ quiz: {}, done: {}, mat: {}, cir: {}, bal: {} });
const mostrar = d => { for (const k in progreso) progreso[k] = d[k]; };

export function leer() {
  if (memoria) return memoria;
  try { return Object.assign(vacio(), JSON.parse(localStorage.getItem(KEY))); } catch { return vacio(); }
}
export const cargar = () => mostrar(leer());

// Relee antes de escribir: otra página abierta puede haber guardado algo
export function guardar(cambio) {
  const d = leer();
  cambio(d);
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { memoria = d; }
  mostrar(d);
}
export const aprobada = l => Array.from({ length: l.preguntas }, (_, i) => progreso.quiz[l.id + i]).every(Boolean);

// Al volver con el botón «atrás», el navegador puede mostrar una copia antigua de la página
if (typeof window !== 'undefined') addEventListener('pageshow', e => { if (e.persisted) cargar(); });
