// Dibujos SVG: planta, tanque, sistemas y gráfica de línea.
import S from './sim.js';

const r1 = x => +x.toFixed(1);
const leaf = (x, y, a, l, w, fill, edge, vein) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})">
  <path d="M0 0C${r1(w)} ${r1(-l * .25)} ${r1(w)} ${r1(-l * .9)} 0 ${r1(-l)}C${r1(-w)} ${r1(-l * .9)} ${r1(-w)} ${r1(-l * .25)} 0 0Z" fill="${fill}" ${edge ? `stroke="${edge}" stroke-width="${r1(Math.max(1.5, l * .06))}"` : ''}/>
  <path d="M0 0V${r1(-l * .85)}" stroke="${vein}" stroke-width="${r1(Math.max(.8, l * .035))}" fill="none"/></g>`;

// Mezcla de dos colores hexadecimales, t de 0 a 1
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

// Hoja de lechuga: nervio curvo y borde rizado. bend dobla la punta hacia fuera.
function ruffle(x, y, deg, len, w, bend, fill, k, seed, edad) {
  const edge = k.edge || (k.borde === edad ? '#96582a' : '');
  const a = (deg - 90) * Math.PI / 180, small = len < 34, N = small ? 6 : 13;
  const mid = t => { const b = a + bend * t; return [x + Math.cos(b) * len * t, y + Math.sin(b) * len * t, b + bend * t]; };
  const side = d => Array.from({ length: N }, (_, i) => {
    const t = (i + 1) / N, [mx, my, b] = mid(t);
    const wave = small ? 1 : 1 + (i % 2 ? .1 : -.07) * (.4 + t) * (1 + .5 * Math.sin(seed * 3 + i));
    const hw = w * Math.sin(Math.PI * Math.min(1, .06 + .84 * t ** .8)) ** .75 * wave;
    return [mx - Math.sin(b) * hw * d, my + Math.cos(b) * hw * d];
  });
  const pts = [[x, y], ...side(1), ...side(-1).reverse()], n = pts.length;
  const m = (p, q) => `${r1((p[0] + q[0]) / 2)} ${r1((p[1] + q[1]) / 2)}`;
  const d = 'M' + m(pts[n - 1], pts[0]) + pts.map((p, i) => `Q${r1(p[0])} ${r1(p[1])} ${m(p, pts[(i + 1) % n])}`).join('') + 'Z';
  const rib = k.verde === edad ? '#1f7a40' : mix(fill, '#f2f7d8', .55), e = mid(.86);
  let veins = `M${r1(x)} ${r1(y)}Q${mid(.5).slice(0, 2).map(r1).join(' ')} ${r1(e[0])} ${r1(e[1])}`;
  if (!small) for (const t of [.3, .48, .66]) for (const q of [-1, 1]) {
    const [mx, my, b] = mid(t), l = w * .56;
    veins += `M${r1(mx)} ${r1(my)}l${r1(Math.cos(b + q * .85) * l)} ${r1(Math.sin(b + q * .85) * l)}`;
  }
  return `<path d="${d}" fill="${fill}" stroke="${edge || mix(fill, '#0b3a20', .3)}" stroke-width="${r1(edge ? Math.max(1.5, len * .045) : Math.max(.5, len * .009))}" stroke-linejoin="round"/><path d="${veins}" fill="none" stroke="${rib}" stroke-width="${r1(Math.max(.6, len * .016))}" stroke-linecap="round" opacity=".75"/>`;
}
// Capas de atrás hacia delante: [ángulo, largo, ancho, tono de 0 (hoja vieja) a 1 (nueva)]
const ROSETA = [[-34, .92, .3, .1], [34, .9, .3, .1], [-12, .98, .3, .25], [14, .96, .3, .25], [-82, .98, .27, 0], [82, 1, .27, 0], [-60, .98, .3, .06], [61, .96, .3, .06], [-42, .82, .29, .38], [41, .84, .29, .38], [-4, .82, .32, .6], [-64, .66, .27, .5], [65, .64, .27, .5], [-26, .64, .29, .8], [27, .62, .29, .8], [1, .52, .28, 1]];
const PLANTULA = [[-68, .9, .26, 0], [68, .9, .26, 0], [-24, .85, .26, .6], [26, .8, .26, 1]];

// Raíz: haz de hebras que se abren y ondulan
function root(x, y, len, open, n = 9) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) * 2 - 1 : 0, l = len * (1 - .34 * Math.abs(u) - .12 * ((i * 7) % 3) / 2), dx = u * open, w = (i % 2 ? 1 : -1) * open * .16;
    d += `M${r1(x + u * open * .32)} ${r1(y)}c${r1(dx * .5 + w)} ${r1(l * .3)} ${r1(dx * .9 - w)} ${r1(l * .6)} ${r1(dx * .75 + w * .5)} ${r1(l)}`;
    if (len > 70 && i % 2) d += `M${r1(x + dx * .72)} ${r1(y + l * .5)}q${r1(w * 1.4)} ${r1(l * .1)} ${r1(w * 1.6)} ${r1(l * .26)}`;
  }
  return `<path d="${d}"/>`;
}

// Colores según el problema visible: hojas viejas, nuevas y bordes
function look(ids, health) {
  const l = { old: '#2f9a55', young: '#7cc95a', vein: '#1c6d3b', edge: '', droop: 0 };
  if (ids.includes('ecLow')) l.old = '#e3cf52';
  if (ids.includes('phHigh')) { l.young = '#f0e27a'; l.vein = '#1f7a40'; }
  // Carencias de un solo nutriente: `borde` y `verde` dicen si afectan a las hojas viejas o a las nuevas
  if (ids.includes('def-N')) l.old = '#e3cf52';
  if (ids.includes('def-P')) l.old = '#6a5078';
  if (ids.includes('def-K')) l.borde = 'old';
  if (ids.includes('def-Ca')) l.borde = 'young';
  if (ids.includes('def-Mg')) { l.old = '#dcd35f'; l.verde = 'old'; }
  if (ids.includes('def-Fe')) { l.young = '#f0e27a'; l.verde = 'young'; }
  if (ids.includes('phLow')) l.old = '#a3a04c';
  if (ids.includes('ecHigh') || ids.includes('lightHigh')) l.edge = '#96582a';
  if (ids.includes('oxygen') || ids.includes('dry') || ids.includes('roots')) l.droop = 22;
  if (health < .5) { l.old = '#b59a45'; l.droop = 28; }
  if (health <= 0) return { old: '#8a6a3d', young: '#9b7a48', vein: '#5f4526', edge: '', droop: 50 };
  return l;
}
// size 0..1; (x,y) es la base de la planta
function plant(crop, x, y, size, k, H = 120) {
  const tone = (i, n) => i < n * .55 ? k.old : k.young;
  const borde = (i, n) => k.edge || (k.borde === (i < n * .55 ? 'old' : 'young') ? '#96582a' : '');
  let o = '';
  if (crop === 'lechuga') {
    const L = 16 + H * .62 * size;
    for (const [i, [a, l, w, t]] of (size < .1 ? PLANTULA : ROSETA).entries()) {
      const s = Math.sign(a) || 1, drop = k.droop * (1 - t * .6);
      const deg = Math.sign(a) * Math.min(118, Math.abs(a) + drop);
      const fill = mix(mix(k.old, k.young, t), t < .2 ? '#0f4a2a' : '#ffffff', t < .2 && k.old === '#2f9a55' ? .16 : t * .06);
      o += ruffle(x, y, deg, L * l, L * w, s * (Math.abs(a) > 50 ? -.1 : .16), fill, k, i, t < .3 ? 'old' : t > .55 ? 'young' : '');
    }
    return o;
  }
  const h = (22 + H * size) * (k.droop > 20 ? .85 : 1), n = 5;
  o += `<path d="M${x} ${y}V${r1(y - h)}" stroke="${k.vein}" stroke-width="${r1(2 + 3 * size)}"/>`;
  for (let i = 0; i < n; i++) {
    const yy = y - h * (.15 + .82 * i / (n - 1)), l = (12 + H * .42 * size) * (1 - i * .1);
    for (const d of [-1, 1]) o += leaf(x, yy, d * (74 - i * 9 + k.droop), l, l * (crop === 'tomate' ? .26 : .36), tone(i, n), borde(i, n), k.vein);
    if (size > .55 && (crop === 'tomate' || crop === 'fresa') && i < 3) o += `<circle cx="${r1(x + (i % 2 ? 15 : -15) * size)}" cy="${r1(yy + 7)}" r="${crop === 'tomate' ? 9 * size : 5.5 * size}" fill="#e2412e"/>`;
  }
  return o + leaf(x, y - h, 0, 10 + 18 * size, 5 + 6 * size, k.young, borde(n, n), k.vein);
}

// Maceta de rejilla colgada de la bandeja
const pot = (x, y, z = 1) => `<path d="M${r1(x - 18 * z)} ${y}h${r1(36 * z)}l${r1(-5 * z)} ${r1(26 * z)}h${r1(-26 * z)}z" fill="var(--pot)"/><path d="M${r1(x - 7 * z)} ${r1(y + 10 * z)}l${r1(1 * z)} ${r1(11 * z)}M${r1(x)} ${r1(y + 10 * z)}v${r1(11 * z)}M${r1(x + 7 * z)} ${r1(y + 10 * z)}l${r1(-1 * z)} ${r1(11 * z)}" stroke="var(--air)" stroke-opacity=".45" stroke-width="${r1(1.6 * z)}"/>`;
const bubble = (x, y, r, i) => `<circle class="bub" style="animation-delay:-${(i * .37 % 1.6).toFixed(2)}s" cx="${x}" cy="${y}" r="${r}"/>`;

function tank(s) {
  const c = S.CROPS[s.crop], ids = S.diagnose(s).map(d => d.id), k = look(ids, s.health);
  const size = Math.min(1, (s.mass / c.max) ** .5), n = Math.min(s.plants, 4);
  const top = 232, bot = 384, lvl = bot - (bot - top - 8) * S.clamp(s.W / s.cap, 0, 1);
  const ec = S.ec(s), glow = s.hours ? S.clamp(s.ppfd / 500, .04, 1) * .5 : 0;
  const rootC = s.roots > .75 ? '#fdf8e8' : s.roots > .45 ? '#d0b283' : '#7a4c28';
  let roots = '', plants = '', bubs = '', scale = '';
  for (let i = 0; i < n; i++) {
    const x = 232 + (i - (n - 1) / 2) * (n > 3 ? 90 : 108), len = 26 + 104 * size * (.4 + .6 * s.roots);
    roots += root(x, top + 16, len, 12 + 16 * size);
    plants += pot(x, top - 6) + plant(s.crop, x, top - 5, size, k, 118);
  }
  if (s.pump) for (let i = 0; i < 12; i++) bubs += bubble(80 + i * 27, bot - 16 - (i * 23) % 38, 1.5 + i % 3 * .8, i);
  // Escala graduada: litros en el vidrio
  for (let i = 0; i <= 20; i++) {
    const y = r1(bot - (bot - top - 8) * i / 20), big = i % 5 === 0;
    scale += `<path d="M26 ${y}h${big ? 12 : 6}"/>` + (big && i && i < 20 ? `<text x="42" y="${y + 4}">${+(s.cap * i / 20).toFixed(1)} L</text>` : '');
  }
  return `<svg viewBox="0 0 440 400" role="img" aria-label="${c.name} en un tanque hidropónico: ${s.health <= 0 ? 'planta muerta' : 'salud ' + Math.round(s.health * 100) + ' %'}, agua al ${Math.round(s.W / s.cap * 100)} %">
<rect width="440" height="400" fill="var(--air)"/><path d="M96 32H344L432 ${top - 6}H8Z" fill="#fff3b8" style="opacity:calc(${r1(glow * 2.2)}*var(--lz))"/>
<path d="M130 0v16M310 0v16" stroke="var(--mut)" stroke-width="1.5"/><rect x="84" y="14" width="272" height="12" rx="4" fill="var(--pot)"/><rect x="92" y="25" width="256" height="4" rx="2" fill="#fff0a0" opacity="${r1(.3 + glow)}"/>
<path d="M18 ${top}V382a10 10 0 0 0 10 10H412a10 10 0 0 0 10-10V${top}" fill="var(--glass)"/>
<path d="M24 ${r1(lvl)}H416V380a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6Z" fill="hsl(${r1(196 - Math.min(ec, 4) * 9)} 44% ${r1(64 - Math.min(ec, 4) * 5)}%)"/>
<path d="M24 ${r1(lvl)}H416" stroke="#fff" stroke-width="1.5" opacity=".8"/>
<path d="M24 ${r1(lvl)}H416V380a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6Z" fill="var(--dusk)"/>
<g stroke="var(--onw)" stroke-width="1" opacity=".8" font-size="11" font-weight="500">${scale.replaceAll('<text', '<text fill="var(--onw)" stroke="none"')}</g>
<g fill="none" stroke="${rootC}" stroke-width="1.7" stroke-linecap="round">${roots}</g>
<g fill="#fff" opacity=".8">${bubs}</g>${s.pump ? `<rect x="70" y="${bot - 7}" width="316" height="7" rx="3.5" fill="#35505a"/>` : ''}
<rect x="10" y="${top - 6}" width="420" height="13" rx="4" fill="var(--tray)"/><path d="M12 ${top + 7}h416" stroke="#0f3440" stroke-opacity=".18" stroke-width="1.5"/>${plants}</svg>`;
}

// Portada: una bandeja que cruza la pantalla con la misma lechuga en seis semanas
function scene(W, H, lid, zoom, items, lamp, cls) {
  const k = look([], 1), big = W < 1000, fs = big ? 23 : 15;
  let roots = '', plants = '', marks = '', bubs = '';
  for (const [x, size, week] of items) {
    const z = .8 + size * .9;
    roots += root(x, lid + 28, 24 + (H - lid - 60) * Math.min(1, size * 1.1 + .08), 10 + 44 * size, size > .4 ? 15 : 9);
    plants += pot(x, lid - 2, z) + plant('lechuga', x, lid, size, k, zoom);
    marks += `<text x="${r1(x + 24 + 46 * size)}" y="${lid + (big ? 70 : 58)}">Semana ${week}</text>`;
  }
  for (let i = 0; i < W / 62; i++) bubs += bubble(30 + i * 61, H - 14 - (i * 47) % 90, 2 + i % 3, i);
  const ticks = Array.from({ length: Math.floor(W / 20) }, (_, i) => `M${i * 20 + 10} ${lid}v${i % 5 ? 5 : 9}`).join('');
  return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lechugas de la semana ${items[0][2]} a la semana ${items.at(-1)[2]} sobre una bandeja, con las raíces dentro del agua">
<defs><linearGradient id="ag-${cls}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--w1)"/><stop offset="1" stop-color="var(--w2)"/></linearGradient><linearGradient id="lz-${cls}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff3b8" style="stop-opacity:var(--lz)"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient></defs>
<path d="M${lamp[0]} 46H${lamp[1]}L${lamp[1] + 90} ${lid}H${lamp[0] - 90}Z" fill="url(#lz-${cls})"/>
<path d="M${lamp[0] + 60} -900V34M${lamp[1] - 60} -900V34" stroke="var(--mut)" stroke-width="1.5"/><rect x="${lamp[0]}" y="32" width="${lamp[1] - lamp[0]}" height="13" rx="4" fill="var(--pot)"/><rect x="${lamp[0] + 8}" y="44" width="${lamp[1] - lamp[0] - 16}" height="4" rx="2" fill="#ffeb8f"/>
<rect y="${lid + 10}" width="${W}" height="${H - lid - 10}" fill="url(#ag-${cls})"/><path d="M0 ${lid + 36}H${W}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
<g fill="none" stroke="#fdf8e8" stroke-width="1.8" stroke-linecap="round" opacity=".92">${roots}</g><g fill="#fff" opacity=".6">${bubs}</g>
<rect y="${lid}" width="${W}" height="${big ? 34 : 27}" fill="var(--tray)"/><path d="${ticks}" stroke="var(--mut)" stroke-opacity=".6"/>${plants}
<g font-size="${fs}" fill="var(--onw)">${marks}</g>
<g font-size="${fs}" font-weight="500"><text x="${lamp[0] - 14}" y="45" text-anchor="end" fill="var(--sec)">Luz</text>${big ? '' : `<text x="${items.at(-1)[0] - 62}" y="${lid + 58}" text-anchor="end" fill="var(--onw)">Sostén</text>`}<text x="${big ? 24 : 690}" y="${H - 26}" fill="var(--onw)">Agua, sales y oxígeno</text></g></svg>`;
}
const hero = () => scene(1600, 700, 500, 290, [[110, 0, 1], [330, .05, 2], [570, .13, 3], [830, .3, 4], [1110, .6, 5], [1405, 1, 6]], [1010, 1530], 'ancha')
  + scene(760, 560, 330, 270, [[90, .1, 2], [300, .4, 4], [570, .92, 6]], [330, 730], 'alta');

// Esquemas de los seis sistemas
function system(id) {
  const k = look([], 1), P = (x, y, z = .28) => plant('lechuga', x, y, z, k, 100), R = (x, y, l) => `<path d="M${x} ${y}q-9 ${l / 2} -5 ${l}M${x} ${y}v${l}M${x} ${y}q9 ${l / 2} 5 ${l}" stroke="#fdf8e8" stroke-width="2" fill="none"/>`;
  const W = 'var(--w2)', T = 'var(--pot)', box = (x, y, w, h, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--glass)"/><rect x="${x + 4}" y="${y + h - l}" width="${w - 8}" height="${l - 4}" rx="3" fill="${W}"/>`;
  const pipe = d => `<path d="${d}" fill="none" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>`;
  const t = (x, y, s) => `<text x="${x}" y="${y}" font-size="13" font-weight="500" fill="var(--ink)">${s}</text>`;
  const pot = x => `<path d="M${x - 24} 92h48l-7 42h-34z" fill="var(--pot)"/>`;
  const D = {
    kratky: () => box(70, 100, 180, 100, 58) + R(120, 100, 80) + R(200, 100, 80) + P(120, 98) + P(200, 98) + `<rect x="62" y="94" width="196" height="9" rx="3" fill="${T}"/>` + t(262, 126, 'aire') ,
    dwc: () => box(70, 100, 180, 100, 90) + R(120, 104, 70) + R(200, 104, 70) + P(120, 98) + P(200, 98) + `<rect x="62" y="94" width="196" height="9" rx="3" fill="${T}"/>` + [95, 140, 160, 180, 226].map((x, i) => `<circle cx="${x}" cy="${180 - i * 13 % 40}" r="4" fill="#fff"/>`).join('') + pipe('M300 150V192H90') + `<rect x="280" y="124" width="40" height="28" rx="5" fill="${T}"/>` + t(272, 116, 'aireador'),
    nft: () => `<path d="M40 82L270 104V124L40 102Z" fill="var(--glass)"/><path d="M40 95L270 117V124L40 102Z" fill="${W}"/>` + P(90, 86, .2) + P(155, 92, .2) + P(220, 98, .2) + `<path d="M270 120q14 4 12 40" stroke="${W}" stroke-width="5" fill="none"/>` + box(190, 158, 112, 46, 34) + pipe('M190 190H24V92H42') + t(56, 180, 'bomba'),
    flujo: () => box(50, 88, 200, 44, 26) + [90, 150, 210].map(x => pot(x).replace('92h48', '84h48') + P(x, 86, .2)).join('') + box(90, 160, 130, 44, 30) + pipe('M120 180V126') + `<path d="M186 130v32" stroke="${W}" stroke-width="6"/>` + t(232, 180, 'sube y baja'),
    goteo: () => [80, 160, 240].map(x => pot(x) + P(x, 94, .22) + `<path d="M${x + 14} 44v34" stroke="${T}" stroke-width="3"/><circle cx="${x + 14}" cy="85" r="4" fill="${W}"/>`).join('') + pipe('M24 180V42H256') + box(20, 160, 280, 44, 28),
    aero: () => box(70, 92, 180, 112, 24) + R(120, 96, 50) + R(200, 96, 50) + P(120, 90) + P(200, 90) + `<rect x="62" y="86" width="196" height="9" rx="3" fill="${T}"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${128 + i * 8}" cy="${158 - (i * 17) % 34}" r="2.6" fill="#e9fbff"/>`).join('') + pipe('M160 200V168') + t(264, 150, 'niebla'),
  };
  return `<svg viewBox="0 0 340 215" role="img" aria-label="Esquema del sistema"><rect width="340" height="215" rx="12" fill="var(--air)"/>${D[id]()}</svg>`;
}

// Línea única con franja ideal. pts: [[x,y]]
function line(svg, pts, { band, lo, hi, xf, yf = 1, label = '' }) {
  const w = svg.clientWidth || 320, h = svg.clientHeight || 170, L = 34, R = 46, T = 10, B = 24;
  const ys = pts.map(p => p[1]).concat(band || []);
  lo = Math.min(lo ?? Infinity, ...ys); hi = Math.max(hi ?? -Infinity, ...ys); if (hi - lo < .5) hi = lo + .5;
  const x0 = pts[0]?.[0] ?? 0, x1 = Math.max(pts.at(-1)?.[0] ?? 1, x0 + 1);
  const X = v => L + (v - x0) / (x1 - x0) * (w - L - R), Y = v => h - B - (v - lo) / (hi - lo) * (h - T - B);
  const last = pts.at(-1), one = pts.length < 2;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = (band ? `<rect class="ok-band" x="${L}" y="${Y(band[1])}" width="${w - L - R}" height="${Y(band[0]) - Y(band[1])}"/>` : '')
    + [lo, (lo + hi) / 2, hi].map(v => `<path class="gr" d="M${L} ${Y(v)}H${w - R}"/><text class="ax" x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v.toFixed(yf)}</text>`).join('')
    + `<text class="ax" x="${L}" y="${h - 5}">${xf(x0)}</text>${one ? (h > 180 ? `<text class="ax" x="${(L + w - R) / 2}" y="${Y((band || [lo, hi]).reduce((a, b) => a + b) / 2) + 18}" text-anchor="middle">Avanza el tiempo para dibujar la curva</text>` : '') : `<text class="ax" x="${w - R}" y="${h - 5}" text-anchor="end">${xf(x1)}</text>`}`
    + (pts.length ? `<path class="ln" d="M${pts.map(p => r1(X(p[0])) + ' ' + r1(Y(p[1]))).join('L')}"/><circle cx="${X(last[0])}" cy="${Y(last[1])}" r="4.5" fill="var(--water)"/><text x="${X(last[0]) + 8}" y="${Y(last[1]) + 5}" font-size="13" font-weight="600" fill="var(--ink)">${last[1].toFixed(yf)}</text>` : '')
    + '<g class="tip"></g>';
  svg.onpointermove = e => {
    if (!pts.length) return;
    const px = e.clientX - svg.getBoundingClientRect().left, v = x0 + (px - L) / (w - L - R) * (x1 - x0);
    const p = pts.reduce((a, b) => Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a), end = X(p[0]) > w / 2;
    svg.querySelector('.tip').innerHTML = `<path d="M${X(p[0])} ${T}V${h - B}" stroke="var(--mut)"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="var(--ink)"/><text x="${X(p[0]) + (end ? -8 : 8)}" y="${T + 12}" ${end ? 'text-anchor="end"' : ''} font-size="13" font-weight="600" fill="var(--ink)" stroke="var(--card)" stroke-width="4" paint-order="stroke">${xf(p[0])}: ${label}${p[1].toFixed(yf)}</text>`;
  };
  svg.onpointerleave = () => { svg.querySelector('.tip').innerHTML = ''; };
}
export default { plant, look, tank, hero, system, line };
