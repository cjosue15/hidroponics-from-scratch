// Dibujos de la lección «Construye un circuito»: el circuito y la curva de la bomba.
import S from './sim.js';
import D from './dibujo.js';
import { BOMBAS, pumpHead, friction } from './circuito.js';

export const AVERIAS = [['nada', 'Sin avería', {}], ['luz', 'Corte de luz', { on: false }], ['filtro', 'Filtro sucio', { dirt: 85 }], ['raices', 'Raíces en el retorno', { clog: 80 }]];

export function dibujar(o, r) {
  const wet = r.q > 0, over = r.issues.some(i => i.id === 'overflow'), n = Math.min(o.channels, 4), k = D.look(o.on && wet ? [] : ['dry'], 1);
  const top = 178 - o.height * 48, gap = Math.min(44, (222 - top) / n), drop = 4 + o.slope * 3.2;
  const T = 'var(--pot)', W = 'var(--w2)', hose = 3 + o.dia / 5, ret = 5 + o.ret / 7;
  const dash = `class="flow" stroke-dasharray="7 9" stroke-linecap="round" fill="none" stroke="#e9fbff" stroke-width="2.5"`;
  let ch = '';
  for (let i = n - 1; i >= 0; i--) {
    const y = top + i * gap;
    ch += `<path d="M96 ${y}L364 ${y + drop}v13L96 ${y + 13}Z" fill="var(--tray)" stroke="var(--glass)" stroke-width="1.5"/>`
      + (wet ? `<path d="M98 ${y + 9}L362 ${y + drop + 9}" stroke="${W}" stroke-width="${S.clamp(1.5 + r.per * 1.6, 2, 7)}"/><path d="M98 ${y + 9}L362 ${y + drop + 9}" ${dash}/>` : '')
      + [140, 200, 260, 320].map(x => D.plant('lechuga', x, y + drop * (x - 96) / 268 + 1, .06, k, 90)).join('');
  }
  const lvl = wet ? 330 : 318, last = top + (n - 1) * gap;
  const label = (x, y, t, end, c = 'var(--ink)') => `<text x="${x}" y="${y}" font-size="15" font-weight="500" fill="${c}" ${end ? 'text-anchor="end"' : ''}>${t}</text>`;
  return `<svg viewBox="0 0 440 400" role="img" aria-label="Circuito con ${o.channels} canales, ${wet ? r.per.toFixed(1) + ' litros por minuto en cada uno' : 'sin caudal'}"><rect width="440" height="400" fill="var(--air)"/>
<rect x="60" y="300" width="250" height="84" rx="8" fill="var(--glass)"/><rect x="66" y="${lvl}" width="238" height="${378 - lvl}" rx="4" fill="var(--w1)"/>
<path d="M86 350V${top + 5}" stroke="${T}" stroke-width="${hose + 3}" fill="none"/>${wet ? `<path d="M86 350V${top + 5}" ${dash}/>` : ''}
${ch}<path d="M371 ${top + drop}V282H270V316" fill="none" stroke="var(--pipe)" stroke-width="${ret + 2}" stroke-linejoin="round"/>${wet ? `<path d="M371 ${top + drop}V282H270V316" ${dash}/>` : ''}
${over ? `<g fill="${W}"><ellipse cx="380" cy="386" rx="46" ry="7"/>${[0, 1, 2, 3].map(i => `<circle cx="${388 + i % 2 * 9}" cy="${last + drop + 24 + i * 34}" r="5"/>`).join('')}</g>` : ''}
<rect x="68" y="346" width="44" height="28" rx="5" fill="${o.on ? 'var(--go)' : 'var(--pipe)'}"/>
${label(120, 366, o.on ? 'Bomba' : 'Parada', 0, 'var(--onw)')}${label(296, 366, 'Depósito', 1, 'var(--onw)')}${label(76, 262, 'Subida', 1)}${label(358, 262, 'Retorno', 1)}${label(230, top - 34 < 16 ? 16 : top - 34, n < o.channels ? `Canales (4 de ${o.channels})` : 'Canales').replace('<text', '<text text-anchor="middle"')}</svg>`;
}

// Curva de la bomba frente a lo que exige el circuito
export function curva(svg, o, r) {
  const p = BOMBAS[o.pump], w = svg.clientWidth || 320, h = 220, L = 34, R = 14, T = 14, B = 40, qm = p.q / 60, hm = Math.max(p.h, o.height) * 1.15;
  const X = q => L + q / qm * (w - L - R), Y = v => h - B - v / hm * (h - T - B);
  const path = f => { let d = ''; for (let i = 0; i <= 60; i++) { const q = qm * i / 60, v = f(q); if (v > hm || v < 0) break; d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(v).toFixed(1); } return d; };
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = [0, hm / 2, hm].map(v => `<path class="gr" d="M${L} ${Y(v)}H${w - R}"/><text class="ax" x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v.toFixed(1)}</text>`).join('')
    + [0, qm / 2, qm].map((q, i) => `<text class="ax" x="${X(q)}" y="${h - 22}" text-anchor="${['start', 'middle', 'end'][i]}">${q.toFixed(0)}</text>`).join('') + `<text class="ax" x="${w - R}" y="${h - 4}" text-anchor="end">caudal total, L/min</text>`
    + `<path class="ln" d="${path(q => pumpHead(p, q))}"/><path class="ln" d="${path(q => o.height + friction(o, q))}" style="stroke:var(--ink);stroke-dasharray:6 5"/>`
    + (r.q > 0 ? `<circle cx="${X(r.q)}" cy="${Y(pumpHead(p, r.q))}" r="7" fill="var(--leaf)" stroke="var(--card)" stroke-width="2"/>` : '');
}
