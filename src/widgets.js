// Mini experimentos de cada lección. Cada función recibe el contenedor y el almacén `store`.
import S from './sim.js';
import D from './dibujo.js';
import circuito from './taller.js';
import { SISTEMAS, ELEMENTOS, LISTA } from './curso.js';

const range = (id, label, min, max, step, val) => `<label for="${id}">${label} <output id="${id}-v"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const bar = (name, v, extra = '') => `<div class="bar"><span>${name}</span><div class="trk"><i class="${v < .55 ? 'lo' : ''}" style="width:${Math.round(v * 100)}%"></i>${extra}</div><span>${Math.round(v * 100)} %</span></div>`;
const live = (el, fn) => { el.addEventListener('input', fn); fn(); };
const pick = (el, items, sel, cb) => {           // grupo de botones con uno activo
  el.innerHTML = items.map(([id, t]) => `<button type="button" data-k="${id}" aria-pressed="${id === sel}">${t}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; for (const x of el.children) x.setAttribute('aria-pressed', x === b); cb(b.dataset.k); };
  cb(sel);
};

export default {
  circuito,

  sistemas(el) {
    el.innerHTML = '<h3>Compara los seis sistemas</h3><div class="row" id="sy"></div><div class="sys" id="sy-o" aria-live="polite"></div>';
    pick(el.querySelector('#sy'), SISTEMAS.map(s => [s[0], s[1]]), 'kratky', id => {
      const s = SISTEMAS.find(x => x[0] === id);
      el.querySelector('#sy-o').innerHTML = D.system(id) + `<div><p>${s[2]}</p><dl><dt>Dificultad</dt><dd>${s[3]}</dd><dt>Si falla la luz</dt><dd>${s[4]}</dd><dt>Va bien con</dt><dd>${s[5]}</dd></dl></div>`;
    });
  },

  nutrientes(el) {
    el.innerHTML = '<h3>Quítale un mineral a la planta</h3><div class="els" id="nu"></div><div class="sys" id="nu-o" aria-live="polite"></div>';
    pick(el.querySelector('#nu'), ELEMENTOS.map(e => [e[0], e[0]]), 'N', id => {
      const [sy, name, mob, job, sign] = ELEMENTOS.find(e => e[0] === id), k = D.look([], 1);
      const rare = ['Cl', 'Ni'].includes(sy);
      if (!rare) {
        const c = { P: '#6b5480', K: null, Mg: '#e3d766', Ca: null, Fe: '#f3e886' }[sy];
        const tone = c === undefined ? '#e3cf52' : c;
        if (tone) k[mob ? 'old' : 'young'] = tone;
        if (sy === 'K' || sy === 'Ca') k.edge = '#96582a';
      }
      el.querySelector('#nu-o').innerHTML = `<svg viewBox="0 0 240 190" role="img" aria-label="Planta con falta de ${name}"><rect width="240" height="190" rx="12" fill="#cfe8ec"/><path d="M88 158h64l-9 26h-46z" fill="#20352c"/>${D.plant('albahaca', 120, 160, .95, k, 104)}</svg>
        <div><p class="big">${sy}</p><p><b>${name}.</b> ${job}</p><p><b>Si falta:</b> ${sign}</p><p class="mut">${mob ? 'Móvil: mira las hojas viejas, las de abajo.' : 'Poco móvil: mira las hojas nuevas, las de arriba.'}</p></div>`;
    });
  },

  ph(el) {
    // [inicio, óptimo desde, óptimo hasta, fin]. Curvas ilustrativas para solución sin suelo.
    const C = { 'Nitrógeno': [3, 5, 7.5, 10], 'Potasio': [3, 5, 8, 11], 'Fósforo': [3.5, 5, 6.5, 8.5], 'Calcio': [3.5, 5.5, 7.2, 9.5], 'Magnesio': [3.5, 5.5, 7.5, 10], 'Hierro': [2, 3.5, 6.1, 7.8], 'Manganeso': [2.5, 4.5, 6.2, 8], 'Boro y zinc': [3, 4.8, 6.5, 8.5] };
    el.innerHTML = `<h3>Mueve el pH y mira qué deja de estar disponible</h3>${range('w-ph', 'pH de la solución', 4, 8.5, .1, 7.4)}<div class="cols"><div><p class="big" id="ph-n"></p><p id="ph-t" aria-live="polite"></p></div><div id="ph-b"></div></div><small>Curvas aproximadas: la forma es real, los porcentajes son ilustrativos. Con quelatos de hierro como DTPA o EDDHA aguanta pH más altos.</small>`;
    live(el, () => {
      const p = +el.querySelector('#w-ph').value, rel = 10 ** Math.abs(7 - p);
      el.querySelector('#w-ph-v').textContent = p.toFixed(1); el.querySelector('#ph-n').textContent = p.toFixed(1);
      el.querySelector('#ph-t').textContent = (Math.abs(p - 7) < .05 ? 'Neutro. ' : `${rel < 10 ? rel.toFixed(1) : Math.round(rel)} veces más ${p < 7 ? 'ácido' : 'alcalino'} que el agua neutra. `)
        + (p < 5 ? 'Demasiado ácido: la raíz sufre y entran mal calcio y magnesio.' : p < 5.5 ? 'Un poco bajo. Vigila.' : p <= 6.5 ? 'Zona buena: todo está razonablemente disponible.' : p <= 7 ? 'Empieza a faltar hierro.' : 'Hierro, manganeso y fósforo están en el agua, pero la planta no los alcanza.');
      el.querySelector('#ph-b').innerHTML = Object.entries(C).map(([n, c]) => bar(n, S.fit(p, c))).join('');
    });
  },

  ec(el) {
    let L = 10, salt = 14;
    el.innerHTML = `<h3>Juega con la concentración</h3><div class="cols"><div><p class="big"><span id="ec-n"></span></p><p class="mut">mS/cm</p><p id="ec-t" aria-live="polite"></p></div><div><p id="ec-l" class="mut"></p>
      <div class="row"><button type="button" data-a="evap">Evaporar 1 L</button><button type="button" data-a="agua">Añadir 1 L de agua</button><button type="button" data-a="nut">Añadir 5 mL de A y B</button><button type="button" data-a="cero">Reiniciar</button></div></div></div>
      <h3 style="margin-top:1.4em">Conversor de ppm</h3><div class="cols"><label for="w-ppm">EC en mS/cm<input type="number" id="w-ppm" min="0" max="10" step="0.1" value="1.4"></label><dl id="ppm-o" style="align-self:end"></dl></div>`;
    const draw = msg => {
      const e = salt / L;
      el.querySelector('#ec-n').textContent = e.toFixed(2);
      el.querySelector('#ec-l').textContent = `${L} L de agua con ${salt.toFixed(0)} unidades de sales`;
      el.querySelector('#ec-t').textContent = msg || (e < .8 ? 'Suave: apta para plántulas.' : e <= 1.8 ? 'Buena para lechuga.' : e <= 4 ? 'Alta para lechuga, normal para tomate.' : 'Excesiva: la raíz no puede absorber agua.');
    };
    el.onclick = ev => {
      const a = ev.target.dataset.a; if (!a) return;
      if (a === 'evap') { if (L > 2) L--; return draw('La EC sube, aunque no has añadido sales: solo se fue agua.'); }
      if (a === 'agua') { if (L < 20) L++; return draw('La EC baja, pero hay las mismas sales. Están más repartidas.'); }
      if (a === 'nut') salt += 5 * S.NUT_EC; else { L = 10; salt = 14; }
      draw();
    };
    draw();
    const inp = el.querySelector('#w-ppm');
    live(inp, () => { const e = +inp.value || 0; el.querySelector('#ppm-o').innerHTML = `<dt>Escala 500</dt><dd>${Math.round(e * 500)} ppm</dd><dt>Escala 700</dt><dd>${Math.round(e * 700)} ppm</dd>`; });
  },

  agua(el) {
    let sel = 'dura';
    const P = 1.1, at = (k, a) => { const w = S.WATERS[k]; return S.solvePH(w.alk + S.BUF * (w.ph - 6) - a, S.carbonOf(w), P); };
    el.innerHTML = `<h3>Mismo ácido, tres aguas</h3><div class="row" id="ag"></div>${range('w-ac', 'Ácido añadido (meq/L)', 0, 6, .1, 1)}<svg id="ag-s" style="width:100%;height:230px;display:block" role="img" aria-label="Curva de pH según ácido añadido"></svg><p id="ag-t" aria-live="polite"></p><small>Con fertilizante ya disuelto y justo después de mezclar. La franja verde va de pH 5.5 a 6.3.</small>`;
    const svg = el.querySelector('#ag-s'), inp = el.querySelector('#w-ac');
    const draw = () => {
      const w = svg.clientWidth || 320, h = 230, L = 30, R = 12, T = 10, B = 40, a = +inp.value;
      const X = v => L + v / 6 * (w - L - R), Y = v => h - B - (v - 3) / 5 * (h - T - B), p = at(sel, a);
      const path = k => 'M' + Array.from({ length: 61 }, (_, i) => X(i / 10).toFixed(1) + ' ' + Y(Math.max(3, at(k, i / 10))).toFixed(1)).join('L');
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.innerHTML = `<rect class="ok-band" x="${L}" y="${Y(6.3)}" width="${w - L - R}" height="${Y(5.5) - Y(6.3)}"/>` + [3, 4, 5, 6, 7, 8].map(v => `<path class="gr" d="M${L} ${Y(v)}H${w - R}"/><text class="ax" x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')
        + [0, 2, 4, 6].map(v => `<text class="ax" x="${X(v)}" y="${h - 22}" text-anchor="middle">${v}</text>`).join('') + `<text class="ax" x="${w - R}" y="${h - 4}" text-anchor="end">meq/L de ácido</text>`
        + Object.keys(S.WATERS).map(k => `<path class="ln" d="${path(k)}" style="${k === sel ? 'stroke-width:3.5' : 'stroke:var(--mut);opacity:.4'}"/>`).join('')
        + `<circle cx="${X(a)}" cy="${Y(Math.max(3, p))}" r="7" fill="var(--hot)" stroke="var(--panel)" stroke-width="2"/>`;
      el.querySelector('#w-ac-v').textContent = a.toFixed(1);
      el.querySelector('#ag-t').innerHTML = `<b>${S.WATERS[sel].name}</b> (${Math.round(S.WATERS[sel].alk * 50)} mg/L de CaCO₃): pH ${p.toFixed(1)}. En un tanque de 20 L serían ${Math.round(a * 20)} mL de ácido 1 N.`;
    };
    pick(el.querySelector('#ag'), Object.entries(S.WATERS).map(([k, w]) => [k, w.name]), sel, k => { sel = k; draw(); });
    inp.addEventListener('input', draw); new ResizeObserver(draw).observe(svg);
  },

  luz(el) {
    el.innerHTML = `<h3>Calcula la luz diaria</h3><div class="cols"><div>${range('w-pp', 'PPFD (µmol/m²/s)', 50, 800, 10, 250)}${range('w-ho', 'Horas al día', 6, 20, 1, 16)}</div><div><p class="big" id="lu-n"></p><p class="mut">mol/m²/día de DLI</p></div></div><div id="lu-b"></div>
      <h3 style="margin-top:1.2em">Oxígeno que cabe en el agua</h3>${range('w-te', 'Temperatura del agua (°C)', 10, 34, 1, 22)}<p id="lu-o" aria-live="polite"></p><small>Rangos de DLI: el de lechuga está publicado; los demás son orientativos. Oxígeno a nivel del mar.</small>`;
    live(el, () => {
      const v = i => +el.querySelector(i).value, d = S.dliOf(v('#w-pp'), v('#w-ho')), t = v('#w-te'), o = S.doSat(t);
      for (const [i, x] of [['#w-pp', v('#w-pp')], ['#w-ho', v('#w-ho')], ['#w-te', t]]) el.querySelector(i + '-v').textContent = x;
      el.querySelector('#lu-n').textContent = d.toFixed(1);
      el.querySelector('#lu-b').innerHTML = Object.values(S.CROPS).map(c => {
        const [, a, b] = c.dli, m = d < a ? 'poca' : d > b ? 'mucha' : 'bien';
        return `<div class="bar"><span>${c.name}</span><div class="trk"><i style="left:${a * 2}%;width:${(b - a) * 2}%"></i><u style="left:${Math.min(99, d * 2)}%"></u></div><span>${m}</span></div>`;
      }).join('');
      el.querySelector('#lu-o').innerHTML = `<b>${o.toFixed(1)} mg/L</b> como máximo. ` + (t < 17 ? 'Mucho oxígeno, pero el frío frena la raíz.' : t <= 23 ? 'Buena zona.' : t <= 26 ? 'Empieza a ser arriesgado.' : 'Riesgo alto de pudrición de raíz.');
    });
  },

  diag(el) {
    const cases = [
      ['Hojas nuevas amarillas con nervios verdes. EC 1.5, pH 7.3.', ['phHigh'], 1, ['Falta hierro en el fertilizante', 'pH alto que bloquea el hierro', 'Exceso de luz'], 'El hierro es poco móvil, así que falla en hojas nuevas. Con pH 7.3 está en el agua, pero no disponible. Baja el pH.'],
      ['Hojas de abajo amarillas por completo. EC 0.4, pH 5.9.', ['ecLow'], 0, ['Falta nutriente, sobre todo nitrógeno', 'pH bajo', 'Falta de oxígeno'], 'La EC delata un tanque agotado. Añade A y B hasta el rango del cultivo.'],
      ['Bordes marrones. EC 3.1 y subiendo, nivel de agua bajando.', ['ecHigh'], 2, ['Falta agua en las hojas por poca luz', 'Hongo en la hoja', 'Exceso de sales'], 'Beben más de lo que comen y las sales se concentran. Diluye con agua.'],
      ['Planta mustia con el depósito lleno. Agua a 28 °C, raíz marrón.', ['oxygen', 'roots'], 1, ['Le falta agua', 'La raíz se asfixia', 'Le falta calcio'], 'Hay agua, pero una raíz sin oxígeno no puede absorberla. Enfría, airea y retira la raíz podrida.'],
    ];
    let i = 0;
    const draw = () => {
      const [txt, ids, ok, opts, why] = cases[i];
      el.innerHTML = `<h3>Caso ${i + 1} de ${cases.length}: ¿cuál es la causa?</h3><div class="case"><svg viewBox="0 0 240 190" role="img" aria-label="Planta enferma"><rect width="240" height="190" rx="12" fill="#cfe8ec"/><path d="M88 158h64l-9 26h-46z" fill="#20352c"/>${D.plant('albahaca', 120, 160, .95, D.look(ids, 1), 104)}</svg><div><p><b>${txt}</b></p><div class="opt">${opts.map((o, j) => `<button type="button" data-j="${j}">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button type="button" class="go" data-next hidden>${i < cases.length - 1 ? 'Siguiente caso' : 'Volver al primero'}</button></div></div>`;
      el.onclick = e => {
        const b = e.target;
        if ('next' in b.dataset) { i = (i + 1) % cases.length; return draw(); }
        if (b.dataset.j === undefined) return;
        const good = +b.dataset.j === ok; b.className = good ? 'right' : 'wrong';
        el.querySelector('.fb').textContent = good ? why : 'No encaja con las mediciones. Mira qué hojas fallan y qué valor está fuera de rango.';
        if (good) el.querySelector('[data-next]').hidden = false;
      };
    };
    draw();
  },

  control(el) {
    el.innerHTML = `<h3>Ajusta un dosificador de pH</h3><div class="cols">${range('w-do', 'Dosis (mL)', 1, 20, 1, 14)}${range('w-ba', 'Banda muerta (± pH)', .05, .6, .05, .05)}${range('w-in', 'Medir cada (horas)', 1, 12, 1, 1)}<p id="co-t" aria-live="polite" style="align-self:center;margin:0"></p></div><svg id="co-s" style="width:100%;height:210px;display:block" role="img" aria-label="pH simulado durante cinco días"></svg><small>Cinco días simulados: 20 L de agua blanda, objetivo pH 5.9. La franja va de 5.5 a 6.3.</small>`;
    const svg = el.querySelector('#co-s'), v = i => +el.querySelector(i).value;
    const draw = () => {
      for (const i of ['#w-do', '#w-ba', '#w-in']) el.querySelector(i + '-v').textContent = v(i);
      const s = S.create({ ec: 1.4, mass: 70, auto: { on: true, ph: 5.9, ml: v('#w-do'), band: v('#w-ba'), every: v('#w-in'), nut: 4 } });
      let ok = 0; const pts = [[0, S.ph(s)]];
      for (let h = 1; h <= 120; h++) { S.step(s); const p = S.ph(s); pts.push([h, p]); if (p >= 5.5 && p <= 6.3) ok++; }
      D.line(svg, pts, { band: [5.5, 6.3], lo: 4.5, hi: 7, xf: h => 'día ' + (h / 24).toFixed(h % 24 ? 1 : 0), label: 'pH ' });
      el.querySelector('#co-t').innerHTML = `<b>${Math.round(ok / 1.2)} % del tiempo en rango</b><br>${s.used.acid} mL de ácido y ${s.used.base} mL de base. ${s.used.base > 10 ? 'Está oscilando: gasta ácido y base para anularse.' : ok > 100 ? 'Estable y con poco gasto.' : 'Tarda demasiado en llegar.'}`;
    };
    el.addEventListener('input', draw); new ResizeObserver(draw).observe(svg);
  },

  montaje(el, store) {
    el.innerHTML = `<h3>Lista de materiales</h3><div id="mo"></div><h3 style="margin-top:1.4em">¿Cuánto fertilizante pongo?</h3><div class="cols">
      <label for="w-vo">Litros del tanque<input type="number" id="w-vo" min="1" max="1000" value="20"></label><label for="w-ob">EC objetivo<input type="number" id="w-ob" min="0.2" max="5" step="0.1" value="1.4"></label>
      <label for="w-ag">EC de tu agua<input type="number" id="w-ag" min="0" max="3" step="0.1" value="0.2"></label><label for="w-et">EC que sube tu abono con 1 mL/L de A y 1 mL/L de B<input type="number" id="w-et" min="0.05" max="3" step="0.05" value="0.4"></label></div><p id="mo-t" aria-live="polite" style="margin-top:14px"></p>`;
    const box = el.querySelector('#mo');
    box.innerHTML = LISTA.map(([a, b], i) => `<label class="check" for="mat-${i}"><input type="checkbox" id="mat-${i}" ${store.d.mat[i] ? 'checked' : ''}><span><strong>${a}</strong><br><small>${b}</small></span></label>`).join('');
    box.onchange = e => { store.d.mat[+e.target.id.slice(4)] = e.target.checked; store.save(); };
    live(el, () => {
      const v = i => +el.querySelector(i).value || 0, ml = v('#w-et') > 0 ? Math.max(0, (v('#w-ob') - v('#w-ag')) / v('#w-et') * v('#w-vo')) : 0;
      el.querySelector('#mo-t').innerHTML = `Unos <b>${Math.round(ml)} mL de A y ${Math.round(ml)} mL de B</b>. Pon tres cuartas partes, mezcla, mide y completa. Para saber lo que sube tu abono, prueba con 1 L de agua y 1 mL de cada parte.`;
    });
  },
};
