// Widget de la lección «Construye un circuito»: dibujo, controles y curva de la bomba.
import S from './sim.js';
import D from './dibujo.js';
import { BOMBAS, BASE, solve, pumpHead, friction } from './circuito.js';
import { MATERIALES } from './curso.js';

const range = (id, label, min, max, step, unit) => `<label for="c-${id}">${label} <output id="c-${id}-v"></output><input type="range" id="c-${id}" data-u="${unit}" min="${min}" max="${max}" step="${step}" value="${BASE[id]}"></label>`;
const AVERIAS = [['nada', 'Sin avería', {}], ['luz', 'Corte de luz', { on: false }], ['filtro', 'Filtro sucio', { dirt: 85 }], ['raices', 'Raíces en el retorno', { clog: 80 }]];

function draw(o, r) {
  const wet = r.q > 0, over = r.issues.some(i => i.id === 'overflow'), n = Math.min(o.channels, 4), k = D.look(o.on && wet ? [] : ['dry'], 1);
  const top = 178 - o.height * 48, gap = Math.min(44, (222 - top) / n), drop = 4 + o.slope * 3.2;
  const T = '#22383a', W = '#2f8fb0', hose = 3 + o.dia / 5, ret = 5 + o.ret / 7;
  const dash = `class="flow" stroke-dasharray="7 9" stroke-linecap="round" fill="none" stroke="#e9fbff" stroke-width="2.5"`;
  let ch = '';
  for (let i = n - 1; i >= 0; i--) {
    const y = top + i * gap;
    ch += `<path d="M96 ${y}L364 ${y + drop}v13L96 ${y + 13}Z" fill="#f6fbfa" stroke="#8fb0b3" stroke-width="1.5"/>`
      + (wet ? `<path d="M98 ${y + 9}L362 ${y + drop + 9}" stroke="${W}" stroke-width="${S.clamp(1.5 + r.per * 1.6, 2, 7)}"/><path d="M98 ${y + 9}L362 ${y + drop + 9}" ${dash}/>` : '')
      + [140, 200, 260, 320].map(x => D.plant('lechuga', x, y + drop * (x - 96) / 268 + 1, .06, k, 90)).join('');
  }
  const lvl = wet ? 330 : 318, last = top + (n - 1) * gap;
  const label = (x, y, t, end) => `<text x="${x}" y="${y}" font-size="19" font-weight="600" fill="#12241d" ${end ? 'text-anchor="end"' : ''}>${t}</text>`;
  return `<svg viewBox="0 0 440 400" role="img" aria-label="Circuito con ${o.channels} canales, ${wet ? r.per.toFixed(1) + ' litros por minuto en cada uno' : 'sin caudal'}"><rect width="440" height="400" rx="12" fill="#cfe8ec"/>
<rect x="60" y="300" width="250" height="84" rx="8" fill="#8fb0b3"/><rect x="66" y="${lvl}" width="238" height="${378 - lvl}" rx="4" fill="#4fa9c4"/>
<path d="M86 350V${top + 5}" stroke="${T}" stroke-width="${hose + 3}" fill="none"/>${wet ? `<path d="M86 350V${top + 5}" ${dash}/>` : ''}
${ch}<path d="M371 ${top + drop}V282H270V316" fill="none" stroke="#5f7f83" stroke-width="${ret + 2}" stroke-linejoin="round"/>${wet ? `<path d="M371 ${top + drop}V282H270V316" ${dash}/>` : ''}
${over ? `<g fill="${W}"><ellipse cx="380" cy="386" rx="46" ry="7"/>${[0, 1, 2, 3].map(i => `<circle cx="${388 + i % 2 * 9}" cy="${last + drop + 24 + i * 34}" r="5"/>`).join('')}</g>` : ''}
<rect x="68" y="346" width="44" height="28" rx="5" fill="${o.on ? '#ff7a59' : '#54666a'}"/>
${label(118, 368, o.on ? 'Bomba' : 'Parada')}${label(300, 368, 'Depósito', 1)}${label(76, 262, 'Subida', 1)}${label(358, 262, 'Retorno', 1)}${label(230, top - 34 < 16 ? 16 : top - 34, n < o.channels ? `Canales (4 de ${o.channels})` : 'Canales').replace('<text', '<text text-anchor="middle"')}</svg>`;
}

// Curva de la bomba frente a lo que exige el circuito
function curve(svg, o, r) {
  const p = BOMBAS[o.pump], w = svg.clientWidth || 320, h = 220, L = 34, R = 14, T = 14, B = 40, qm = p.q / 60, hm = Math.max(p.h, o.height) * 1.15;
  const X = q => L + q / qm * (w - L - R), Y = v => h - B - v / hm * (h - T - B);
  const path = f => { let d = ''; for (let i = 0; i <= 60; i++) { const q = qm * i / 60, v = f(q); if (v > hm || v < 0) break; d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(v).toFixed(1); } return d; };
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = [0, hm / 2, hm].map(v => `<path class="gr" d="M${L} ${Y(v)}H${w - R}"/><text class="ax" x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v.toFixed(1)}</text>`).join('')
    + [0, qm / 2, qm].map((q, i) => `<text class="ax" x="${X(q)}" y="${h - 22}" text-anchor="${['start', 'middle', 'end'][i]}">${q.toFixed(0)}</text>`).join('') + `<text class="ax" x="${w - R}" y="${h - 4}" text-anchor="end">caudal total, L/min</text>`
    + `<path class="ln" d="${path(q => pumpHead(p, q))}"/><path class="ln" d="${path(q => o.height + friction(o, q))}" style="stroke:var(--ink);stroke-dasharray:6 5"/>`
    + (r.q > 0 ? `<circle cx="${X(r.q)}" cy="${Y(pumpHead(p, r.q))}" r="7" fill="var(--hot)" stroke="var(--panel)" stroke-width="2"/>` : '');
}

export default function circuito(el, store) {
  store.d.cir ||= {};
  let bad = 'nada';
  el.innerHTML = `<h3>Diseña el circuito y luego rómpelo</h3><div class="case" style="align-items:start"><div id="c-pic"></div><div><p class="big" id="c-n" style="margin:0 0 6px"></p><p class="mut">L/min en cada canal (ideal: de 1 a 2)</p><div id="c-say" aria-live="polite"></div></div></div>
    <div class="row" id="c-bad" role="group" aria-label="Provocar una avería" style="margin:16px 0">${AVERIAS.map(a => `<button type="button" data-k="${a[0]}" aria-pressed="${a[0] === bad}">${a[1]}</button>`).join('')}</div>
    <div class="cols"><label for="c-pump">Bomba (caudal y altura máximos)<select id="c-pump">${Object.entries(BOMBAS).map(([k, b]) => `<option value="${k}" ${k === BASE.pump ? 'selected' : ''}>${b.name}</option>`).join('')}</select></label>
    ${range('height', 'Altura a subir', .3, 2.5, .1, 'm')}${range('dia', 'Manguera, interior', 10, 25, 1, 'mm')}${range('length', 'Largo de manguera', 1, 12, .5, 'm')}${range('valve', 'Válvula abierta', 20, 100, 5, '%')}${range('channels', 'Canales', 1, 10, 1, '')}${range('chLen', 'Largo de cada canal', 1, 4, .5, 'm')}${range('slope', 'Pendiente', .5, 4, .5, '%')}${range('ret', 'Tubo de retorno, interior', 16, 63, 1, 'mm')}${range('tank', 'Solución en el depósito', 10, 200, 5, 'L')}</div>
    <h3 style="margin-top:1.2em">Por qué sale ese caudal</h3><p>La línea continua es lo que la bomba puede dar. La discontinua es lo que pide tu circuito: altura más rozamiento. Trabaja donde se cruzan.</p><svg id="c-cur" style="width:100%;height:220px;display:block" role="img" aria-label="Curva de la bomba y del circuito"></svg><dl id="c-num" style="margin-top:12px"></dl>
    <p style="margin-top:14px"><small>Bombas genéricas y pérdidas estimadas. Para comprar, usa la curva del fabricante y deja un margen del 25 al 50 %.</small></p>
    <h3 style="margin-top:1.4em">Lista de materiales</h3><div id="c-mat">${MATERIALES.map(([a, b], i) => `<label class="check" for="cir-${i}"><input type="checkbox" id="cir-${i}" ${store.d.cir[i] ? 'checked' : ''}><span><strong>${a}</strong><br><small>${b}</small></span></label>`).join('')}</div>`;
  const $ = q => el.querySelector(q), svg = $('#c-cur');
  const paint = () => {
    const o = { ...BASE, pump: $('#c-pump').value };
    for (const i of el.querySelectorAll('input[type=range]')) { o[i.id.slice(2)] = +i.value; $('#' + i.id + '-v').textContent = `${i.value} ${i.dataset.u}`; }
    Object.assign(o, AVERIAS.find(a => a[0] === bad)[2]);
    const r = solve(o);
    $('#c-pic').innerHTML = draw(o, r); $('#c-n').textContent = r.per.toFixed(1);
    $('#c-say').innerHTML = r.issues.length ? r.issues.map(i => `<p><b>${i.title}.</b> ${i.text}</p>`).join('') : '<p><b>Circuito equilibrado.</b> El agua sube, moja las raíces con una película fina y vuelve sin desbordar.</p>';
    $('#c-num').innerHTML = [['Caudal total', `${r.q.toFixed(1)} L/min (${Math.round(r.q * 60)} L/h)`], ['Altura perdida por rozamiento', `${r.friction.toFixed(2)} m`], ['Capacidad del retorno', `${r.cap.toFixed(1)} L/min`], ['Vuelve al parar la bomba', `unos ${r.back.toFixed(1)} L: deja ese hueco libre`], ['Lechugas que admite el depósito', `unas ${Math.floor(o.tank / 4)}, a 4 L por planta (caben ${o.channels * Math.floor(o.chLen * 5)} en los canales)`], ['El depósito circula entero', r.q > 0 ? `${r.turns.toFixed(1)} veces por hora` : 'no circula'], ['Consumo', `${r.kwh.toFixed(0)} kWh al mes, siempre encendida`]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
    curve(svg, o, r);
  };
  el.addEventListener('input', e => {
    if (e.target.id.startsWith('cir-')) { store.d.cir[e.target.id.slice(4)] = e.target.checked; store.save(); } else paint();
  });
  $('#c-bad').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    bad = b.dataset.k; for (const x of $('#c-bad').children) x.setAttribute('aria-pressed', x === b);
    paint();
  };
  new ResizeObserver(paint).observe(svg);
}
