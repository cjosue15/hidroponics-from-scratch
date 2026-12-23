// Iconos de línea (trazos de Lucide, licencia ISC). Un solo tamaño y grosor.
const P = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  prev: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  next: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  play: '<path d="m6 3 14 9-14 9z"/>',
  pause: '<path d="M8 4v16M16 4v16"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
};
export default n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
