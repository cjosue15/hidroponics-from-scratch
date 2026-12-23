// Dibujos SVG: planta, tanque, sistemas y gráfica de línea.
import S from './sim.js';

const r1 = x => +x.toFixed(1);
const leaf = (x, y, a, l, w, fill, edge, vein) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})">
  <path d="M0 0C${r1(w)} ${r1(-l * .25)} ${r1(w)} ${r1(-l * .9)} 0 ${r1(-l)}C${r1(-w)} ${r1(-l * .9)} ${r1(-w)} ${r1(-l * .25)} 0 0Z" fill="${fill}" ${edge ? `stroke="${edge}" stroke-width="${r1(Math.max(1.5, l * .06))}"` : ''}/>
  <path d="M0 0V${r1(-l * .85)}" stroke="${vein}" stroke-width="${r1(Math.max(.8, l * .035))}" fill="none"/></g>`;

// Colores según el problema visible: hojas viejas, nuevas y bordes
function look(ids, health) {
  const l = { old: '#2f9a55', young: '#7cc95a', vein: '#1c6d3b', edge: '', droop: 0 };
  if (ids.includes('ecLow')) l.old = '#e3cf52';
  if (ids.includes('phHigh')) { l.young = '#f0e27a'; l.vein = '#1f7a40'; }
  if (ids.includes('phLow')) l.old = '#a3a04c';
  if (ids.includes('ecHigh') || ids.includes('lightHigh')) l.edge = '#96582a';
  if (ids.includes('oxygen') || ids.includes('dry') || ids.includes('roots')) l.droop = 22;
  if (health < .5) { l.old = '#b59a45'; l.droop = 28; }
  if (health <= 0) return { old: '#8a6a3d', young: '#9b7a48', vein: '#5f4526', edge: '', droop: 50 };
  return l;
}
// size 0..1; (x,y) es la base de la planta
function plant(crop, x, y, size, k, H = 120) {
  const mix = (i, n) => i < n * .55 ? k.old : k.young;
  let o = '';
  if (crop === 'lechuga') {
    const L = 16 + H * .62 * size, n = 11;
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1, a = side * (78 - i * 7.4 + k.droop * (1 - i / n));
      o += leaf(x, y, a, L * (1 - i * .015), L * .34, mix(i, n), k.edge, k.vein);
    }
    return o;
  }
  const h = (22 + H * size) * (k.droop > 20 ? .85 : 1), n = 5;
  o += `<path d="M${x} ${y}V${r1(y - h)}" stroke="${k.vein}" stroke-width="${r1(2 + 3 * size)}"/>`;
  for (let i = 0; i < n; i++) {
    const yy = y - h * (.15 + .82 * i / (n - 1)), l = (12 + H * .42 * size) * (1 - i * .1);
    for (const d of [-1, 1]) o += leaf(x, yy, d * (74 - i * 9 + k.droop), l, l * (crop === 'tomate' ? .26 : .36), mix(i, n), k.edge, k.vein);
    if (size > .55 && (crop === 'tomate' || crop === 'fresa') && i < 3) o += `<circle cx="${r1(x + (i % 2 ? 15 : -15) * size)}" cy="${r1(yy + 7)}" r="${crop === 'tomate' ? 9 * size : 5.5 * size}" fill="#e2412e"/>`;
  }
  return o + leaf(x, y - h, 0, 10 + 18 * size, 5 + 6 * size, k.young, k.edge, k.vein);
}

function tank(s, tags) {
  const c = S.CROPS[s.crop], ids = S.diagnose(s).map(d => d.id), k = look(ids, s.health);
  const size = Math.min(1, (s.mass / c.max) ** .5), n = Math.min(s.plants, 4), H = s.crop === 'lechuga' ? 118 : 118;
  const top = 232, bot = 384, lvl = bot - (bot - top - 8) * S.clamp(s.W / s.cap, 0, 1);
  const ec = S.ec(s), glow = s.hours ? S.clamp(s.ppfd / 500, .04, 1) * .5 : 0;
  const rootC = s.roots > .75 ? '#fbf3dc' : s.roots > .45 ? '#c9a874' : '#8a5c36';
  let roots = '', plants = '', bubs = '';
  for (let i = 0; i < n; i++) {
    const x = 220 + (i - (n - 1) / 2) * (n > 3 ? 92 : 110), len = 26 + 108 * size * (.4 + .6 * s.roots);
    for (let j = -3; j <= 3; j++) roots += `<path d="M${x + j * 3} ${top + 10}q${j * 7} ${r1(len * .4)} ${j * 5} ${r1(len * (1 - Math.abs(j) * .09))}"/>`;
    plants += `<path d="M${x - 17} ${top - 7}h34l-5 26h-24z" fill="#20352c"/>` + plant(s.crop, x, top - 5, size, k, H);
  }
  if (s.pump) for (let i = 0; i < 12; i++) bubs += `<circle class="bub" style="animation-delay:-${(i * .37 % 1.6).toFixed(2)}s" cx="${70 + i * 27}" cy="${bot - 16 - (i * 23) % 38}" r="${2 + i % 3}"/>`;
  const tag = (x, y, t, x2, y2, end) => `<path d="M${x} ${y + 5}L${x2} ${y2}" stroke="#12241d" stroke-width="1.5"/><g><rect x="${end ? x - t.length * 8.2 - 8 : x - 8}" y="${y - 17}" width="${t.length * 8.2 + 16}" height="25" rx="5" fill="#fff"/><text x="${end ? x : x}" y="${y}" ${end ? 'text-anchor="end"' : ''} font-size="16" font-weight="600" fill="#12241d">${t}</text></g>`;
  return `<svg viewBox="0 0 440 400" role="img" aria-label="${c.name} en un tanque hidropónico: ${s.health <= 0 ? 'planta muerta' : 'salud ' + Math.round(s.health * 100) + ' %'}, agua al ${Math.round(s.W / s.cap * 100)} %">
<rect width="440" height="400" fill="#bfe0e6"/><path d="M90 30H350L440 232H0Z" fill="#fff6c9" opacity="${r1(glow * 1.6)}"/>
<path d="M130 0v16M310 0v16" stroke="#34504a" stroke-width="3"/><rect x="84" y="14" width="272" height="15" rx="4" fill="#22383a"/><rect x="92" y="26" width="256" height="6" rx="3" fill="#fff3a8" opacity="${r1(.3 + glow)}"/>
<rect x="18" y="${top}" width="404" height="${bot - top + 8}" rx="10" fill="#e9f5f6"/>
<rect x="24" y="${r1(lvl)}" width="392" height="${r1(Math.max(0, bot + 2 - lvl))}" rx="5" fill="hsl(${r1(196 - Math.min(ec, 4) * 9)} 56% ${r1(66 - Math.min(ec, 4) * 5)}%)"/>
<path d="M26 ${r1(lvl)}H414" stroke="#fff" stroke-width="2.5" opacity=".8"/>
<g fill="none" stroke="${rootC}" stroke-width="2.2" stroke-linecap="round">${roots}</g>
<g fill="#fff" opacity=".85">${bubs}</g>${s.pump ? `<rect x="60" y="${bot - 8}" width="320" height="8" rx="4" fill="#4b6470"/>` : ''}
<rect x="10" y="${top - 6}" width="420" height="15" rx="5" fill="#f6fbfa"/><path d="M12 ${top + 8}h416" stroke="#9fbcbc" stroke-width="2"/>${plants}
${tags ? tag(16, 66, 'Luz', 100, 32) + tag(424, 116, 'Sostén', 364, 226, 1) + tag(22, 372, 'Agua, sales y oxígeno', 90, 350) : ''}</svg>`;
}

// Esquemas de los seis sistemas
function system(id) {
  const k = look([], 1), P = (x, y, z = .28) => plant('lechuga', x, y, z, k, 100), R = (x, y, l) => `<path d="M${x} ${y}q-9 ${l / 2} -5 ${l}M${x} ${y}v${l}M${x} ${y}q9 ${l / 2} 5 ${l}" stroke="#fff" stroke-width="2.5" fill="none"/>`;
  const W = '#4fa9c4', T = '#22383a', box = (x, y, w, h, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#8fb0b3"/><rect x="${x + 4}" y="${y + h - l}" width="${w - 8}" height="${l - 4}" rx="3" fill="${W}"/>`;
  const pipe = d => `<path d="${d}" fill="none" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>`;
  const t = (x, y, s) => `<text x="${x}" y="${y}" font-size="15" font-weight="600" fill="#12241d">${s}</text>`;
  const pot = x => `<path d="M${x - 24} 92h48l-7 42h-34z" fill="#a5673f"/>`;
  const D = {
    kratky: () => box(70, 100, 180, 100, 58) + R(120, 100, 80) + R(200, 100, 80) + P(120, 98) + P(200, 98) + `<rect x="62" y="94" width="196" height="9" rx="3" fill="${T}"/>` + t(262, 126, 'aire') ,
    dwc: () => box(70, 100, 180, 100, 90) + R(120, 104, 70) + R(200, 104, 70) + P(120, 98) + P(200, 98) + `<rect x="62" y="94" width="196" height="9" rx="3" fill="${T}"/>` + [95, 140, 160, 180, 226].map((x, i) => `<circle cx="${x}" cy="${180 - i * 13 % 40}" r="4" fill="#fff"/>`).join('') + pipe('M300 150V192H90') + `<rect x="280" y="124" width="40" height="28" rx="5" fill="${T}"/>` + t(272, 116, 'aireador'),
    nft: () => `<path d="M40 82L270 104V124L40 102Z" fill="#8fb0b3"/><path d="M40 95L270 117V124L40 102Z" fill="${W}"/>` + P(90, 86, .2) + P(155, 92, .2) + P(220, 98, .2) + `<path d="M270 120q14 4 12 40" stroke="${W}" stroke-width="5" fill="none"/>` + box(190, 158, 112, 46, 34) + pipe('M190 190H24V92H42') + t(56, 180, 'bomba'),
    flujo: () => box(50, 88, 200, 44, 26) + [90, 150, 210].map(x => pot(x).replace('92h48', '84h48') + P(x, 86, .2)).join('') + box(90, 160, 130, 44, 30) + pipe('M120 180V126') + `<path d="M186 130v32" stroke="${W}" stroke-width="6"/>` + t(232, 180, 'sube y baja'),
    goteo: () => [80, 160, 240].map(x => pot(x) + P(x, 94, .22) + `<path d="M${x + 14} 44v34" stroke="${T}" stroke-width="3"/><circle cx="${x + 14}" cy="85" r="4" fill="${W}"/>`).join('') + pipe('M24 180V42H256') + box(20, 160, 280, 44, 28),
    aero: () => box(70, 92, 180, 112, 24) + R(120, 96, 50) + R(200, 96, 50) + P(120, 90) + P(200, 90) + `<rect x="62" y="86" width="196" height="9" rx="3" fill="${T}"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${128 + i * 8}" cy="${158 - (i * 17) % 34}" r="2.6" fill="#e9fbff"/>`).join('') + pipe('M160 200V168') + t(264, 150, 'niebla'),
  };
  return `<svg viewBox="0 0 340 215" role="img" aria-label="Esquema del sistema"><rect width="340" height="215" rx="12" fill="#cfe8ec"/>${D[id]()}</svg>`;
}

// Línea única con franja ideal. pts: [[x,y]]
function line(svg, pts, { band, lo, hi, xf, yf = 1, label = '' }) {
  const w = svg.clientWidth || 320, h = svg.clientHeight || 170, L = 34, R = 46, T = 10, B = 24;
  const ys = pts.map(p => p[1]).concat(band || []);
  lo = Math.min(lo ?? Infinity, ...ys); hi = Math.max(hi ?? -Infinity, ...ys); if (hi - lo < .5) hi = lo + .5;
  const x0 = pts[0]?.[0] ?? 0, x1 = Math.max(pts.at(-1)?.[0] ?? 1, x0 + 1);
  const X = v => L + (v - x0) / (x1 - x0) * (w - L - R), Y = v => h - B - (v - lo) / (hi - lo) * (h - T - B);
  const last = pts.at(-1);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = (band ? `<rect class="ok-band" x="${L}" y="${Y(band[1])}" width="${w - L - R}" height="${Y(band[0]) - Y(band[1])}"/>` : '')
    + [lo, (lo + hi) / 2, hi].map(v => `<path class="gr" d="M${L} ${Y(v)}H${w - R}"/><text class="ax" x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v.toFixed(yf)}</text>`).join('')
    + `<text class="ax" x="${L}" y="${h - 5}">${xf(x0)}</text><text class="ax" x="${w - R}" y="${h - 5}" text-anchor="end">${xf(x1)}</text>`
    + (pts.length ? `<path class="ln" d="M${pts.map(p => r1(X(p[0])) + ' ' + r1(Y(p[1]))).join('L')}"/><circle cx="${X(last[0])}" cy="${Y(last[1])}" r="4.5" fill="var(--water)"/><text x="${X(last[0]) + 8}" y="${Y(last[1]) + 5}" font-size="14" font-weight="700" fill="var(--ink)">${last[1].toFixed(yf)}</text>` : '')
    + '<g class="tip"></g>';
  svg.onpointermove = e => {
    if (!pts.length) return;
    const px = e.clientX - svg.getBoundingClientRect().left, v = x0 + (px - L) / (w - L - R) * (x1 - x0);
    const p = pts.reduce((a, b) => Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a), end = X(p[0]) > w / 2;
    svg.querySelector('.tip').innerHTML = `<path d="M${X(p[0])} ${T}V${h - B}" stroke="var(--mut)"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="var(--ink)"/><text x="${X(p[0]) + (end ? -8 : 8)}" y="${T + 12}" ${end ? 'text-anchor="end"' : ''} font-size="14" font-weight="700" fill="var(--ink)" stroke="var(--bg)" stroke-width="4" paint-order="stroke">${xf(p[0])}: ${label}${p[1].toFixed(yf)}</text>`;
  };
  svg.onpointerleave = () => { svg.querySelector('.tip').innerHTML = ''; };
}
export default { plant, look, tank, system, line };
