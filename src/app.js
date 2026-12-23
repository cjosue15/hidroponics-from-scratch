// Navegación, progreso y laboratorio.
import './style.css';
import S from './sim.js';
import D from './dibujo.js';
import Misiones from './misiones.js';
import Widgets from './widgets.js';
import ic from './iconos.js';
import { CURSO, FUENTES } from './curso.js';

const KEY = 'hidroponia-v1';
const view = document.getElementById('view'), $ = q => view.querySelector(q);
const store = {
  d: { quiz: {}, done: {}, mat: {}, cir: {}, sim: null },
  load() { try { Object.assign(this.d, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* sin almacenamiento */ } },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { /* sin almacenamiento */ } },
};
store.load();
const passed = m => m.quiz.every((_, i) => store.d.quiz[m.id + i]);
let timer = null, undo = [], sim = null, dose = 5, note = '';

const cut = t => t.replace(/\.$/, '');
// Relleno de los deslizadores y su escala
const fill = i => i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min));
const fills = () => view.querySelectorAll('input[type=range]').forEach(fill);
// Escala graduada con una marca por lección
const ruler = now => `<div class="ruler" aria-hidden="true">${CURSO.map((m, i) => `<i class="${passed(m) ? 'ok' : ''} ${i === now ? 'now' : ''}"></i>`).join('')}</div>`;

// --- Inicio y lista -----------------------------------------------------
function lessons() {
  const n = CURSO.filter(passed).length, m = Misiones.list.filter(x => store.d.done[x.id]).length, next = CURSO.find(x => !passed(x));
  const st = (ok, yes, no) => `<span class="st ${ok ? 'ok' : ''}">${ok ? ic('check') + yes : no}</span>`;
  return `<section class="band" id="lista"><div class="in split"><div class="side"><h2>Lecciones</h2><p class="mut">${n} de ${CURSO.length} completadas</p><p class="mut">Algo más de dos horas de lectura y práctica en total</p></div>
    <ol class="list">${CURSO.map((x, i) => `<li class="${passed(x) ? 'done' : x === next ? 'next' : ''}"><a href="#${x.id}"><span class="no">${i + 1}</span><span><b>${x.title}</b><span class="lead">${x.lead}</span></span>${st(passed(x), 'Hecha', x.min + ' min')}</a></li>`).join('')}</ol></div></section>
    <section class="band"><div class="in split"><div class="side"><h2>Misiones del laboratorio</h2><p class="mut">${m} de ${Misiones.list.length} superadas</p></div>
    <ul class="cards">${Misiones.list.map(x => `<li><a href="#laboratorio" data-mission="${x.id}"><b>${x.title}</b><span class="lead">${cut(x.goal)}</span>${st(store.d.done[x.id], 'Superada', 'Practicar' + ic('next'))}</a></li>`).join('')}</ul></div></section>
    <section class="band"><div class="in split"><div class="side"><h2>Fuentes y límites</h2></div><div><p>Los rangos de cultivo se contrastaron con guías universitarias. El simulador usa química real del pH simplificada, pero el crecimiento y los daños son aproximados: sirve para entender causas y efectos, no para predecir tu cosecha.</p><ul class="src">${FUENTES.map(f => `<li><a href="${f[1]}">${f[0]}</a><small>${f[2]}</small></li>`).join('')}</ul></div></div></section>`;
}
function home() {
  const next = CURSO.find(m => !passed(m)) || CURSO[0], first = next === CURSO[0];
  view.innerHTML = `<section class="hero">${D.hero()}<div class="in"><h1>Aprende a cultivar en agua sin mojarte las manos</h1><p>Doce lecciones cortas y un tanque virtual donde puedes equivocarte gratis: mide, dosifica, avanza el tiempo y mira qué le pasa a la planta.</p><div class="row"><a class="btn go" href="#${next.id}">${first ? 'Empezar el curso' : 'Continuar: ' + next.title}</a><a class="btn" href="#laboratorio">Abrir el laboratorio</a></div></div></section>` + lessons();
}

// --- Lección ------------------------------------------------------------
function lesson(m) {
  const i = CURSO.indexOf(m), prev = CURSO[i - 1], next = CURSO[i + 1], mi = m.mission && Misiones.list.find(x => x.id === m.mission);
  view.innerHTML = `<div class="les"><header class="lh"><div class="where"><span>Lección ${i + 1} de ${CURSO.length}</span>${ruler(i)}<span>${m.min} min</span></div><h1>${m.title}</h1><p>${m.lead}</p></header>
    ${m.w ? '<div class="wid" id="wid"></div>' : ''}<article class="prose">${m.html.replace(/(\d) %/g, '$1\u00a0%')}</article>
    ${mi ? `<div class="wid mision"><div><h3>Practícalo: ${mi.title}</h3><p>${mi.brief}</p></div><a class="btn go" href="#laboratorio" data-mission="${mi.id}">Abrir esta misión</a></div>` : ''}
    <section class="prose"><h2>Comprueba lo que sabes</h2><div id="quiz">${m.quiz.map(([q, o], n) => `<fieldset data-n="${n}"><legend>${q}</legend><div class="opt">${o.map((t, j) => `<button type="button" data-j="${j}">${t}</button>`).join('')}</div><p class="fb" aria-live="polite"></p></fieldset>`).join('')}</div></section>
    <nav class="pn" aria-label="Lecciones">${prev ? `<a class="btn" href="#${prev.id}">${ic('prev')}${prev.title}</a>` : '<span></span>'}${next ? `<a class="btn go" href="#${next.id}">${next.title}${ic('next')}</a>` : '<a class="btn go" href="#lecciones">Ver todas las lecciones</a>'}</nav></div>`;
  if (m.w) Widgets[m.w]($('#wid'), store);
  const mark = (f, j) => {
    const n = +f.dataset.n, [, , ok, why] = m.quiz[n], good = j === ok;
    f.querySelectorAll('button')[j].className = good ? 'right' : 'wrong';
    f.querySelector('.fb').textContent = good ? 'Correcto. ' + why : 'No es esa. Prueba otra.';
    return good;
  };
  for (const f of view.querySelectorAll('#quiz fieldset')) if (store.d.quiz[m.id + f.dataset.n]) mark(f, m.quiz[f.dataset.n][2]);
  $('#quiz').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const f = b.closest('fieldset');
    if (mark(f, +b.dataset.j)) { store.d.quiz[m.id + f.dataset.n] = 1; store.save(); }
  };
}

// --- Laboratorio --------------------------------------------------------
const stop = () => { clearInterval(timer); timer = null; };
const keep = () => { store.d.sim = sim; store.save(); };
const push = () => { undo.push(S.clone(sim)); if (undo.length > 40) undo.shift(); };
function begin(id) {
  stop(); undo = []; note = '';
  const m = Misiones.list.find(x => x.id === id);
  sim = m ? Misiones.start(m) : S.create({ ec: 1.4, ph: 5.9 });
  keep();
}
function advance(h) {
  const was = sim.mission?.done;
  for (let i = 0; i < h && sim.health > 0; i++) { S.step(sim); if (Misiones.check(sim)) break; }
  if (sim.mission?.done && !was) { store.d.done[sim.mission.id] = 1; stop(); }
  if (sim.health <= 0) stop();
}
const slider = (id, label, min, max, step, val) => `<label for="${id}">${label} <output id="${id}-v">${val}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const options = (o, sel) => Object.entries(o).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${v.name}</option>`).join('');

function lab() {
  if (!sim) { sim = store.d.sim; if (!sim) begin('primer-tanque'); }
  const a = sim.auto;
  view.innerHTML = `<h1 class="vh">Laboratorio</h1><section class="mis"><div class="in"><label for="l-mis">Misión<select id="l-mis"><option value="">Modo libre</option>${Misiones.list.map(m => `<option value="${m.id}" ${sim.mission?.id === m.id ? 'selected' : ''}>${m.title}${store.d.done[m.id] ? ' (superada)' : ''}</option>`).join('')}</select></label><div id="l-goal"></div></div></section>
  <section class="labs"><div class="in lab"><div><div class="pic" id="l-pic"></div>
    <div class="time"><button type="button" class="go" id="l-play"></button><div class="seg" role="group" aria-label="Avanzar el tiempo"><button type="button" data-t="1">+1 hora</button><button type="button" data-t="24">+1 día</button><button type="button" data-t="168">+1 semana</button></div><div class="row quiet"><button type="button" id="l-undo">${ic('undo')}Deshacer</button><button type="button" id="l-reset">${ic('reset')}Reiniciar</button></div></div></div>
    <div><div class="mts" id="l-mts"></div>
    <div class="act"><div class="grp"><span>Dosificar</span><div class="seg" role="group" aria-label="Tamaño de la dosis">${[1, 5, 20].map(x => `<button type="button" data-dose="${x}" aria-pressed="${x === dose}">${x} mL</button>`).join('')}</div>
    <div class="trio"><button type="button" data-a="nut">Nutriente A y B</button><button type="button" data-a="acid">pH−</button><button type="button" data-a="base">pH+</button></div></div>
    <div class="grp"><span>Agua</span><div class="trio"><button type="button" data-a="fill">Rellenar</button><button type="button" data-a="drain">Vaciar 25 %</button><button type="button" data-a="change">Cambiar toda</button></div></div></div>
    <div class="say" id="l-say" aria-live="polite"></div></div></div></section>
  <section class="labs"><div class="in charts"><div class="main"><h3>pH</h3><svg id="c-ph" role="img" aria-label="Historial de pH"></svg></div><div><h3>EC (mS/cm)</h3><svg id="c-ec" role="img" aria-label="Historial de EC"></svg></div><div><h3>Peso por planta (g)</h3><svg id="c-ma" role="img" aria-label="Historial de peso"></svg></div></div></section>
  <section class="labs"><div class="in set"><div><h2>Ambiente y tanque</h2><div class="cols">${slider('s-temp', 'Agua (°C)', 10, 34, 1, sim.temp)}${slider('s-ppfd', 'Luz (PPFD)', 0, 800, 10, sim.ppfd)}${slider('s-hours', 'Horas de luz', 0, 24, 1, sim.hours)}<label class="check" for="s-pump"><input type="checkbox" id="s-pump" ${sim.pump ? 'checked' : ''}>Aireador encendido</label></div>
    <h3 class="sub">Montar un tanque nuevo</h3><div class="cols"><label for="n-crop">Cultivo<select id="n-crop">${options(S.CROPS, sim.crop)}</select></label><label for="n-water">Agua<select id="n-water">${options(S.WATERS, sim.waterType)}</select></label><label for="n-vol">Litros<input type="number" id="n-vol" min="5" max="200" value="${sim.cap}"></label><label for="n-n">Plantas<input type="number" id="n-n" min="1" max="20" value="${sim.plants}"></label></div><button type="button" id="n-go">Crear en modo libre</button></div>
    <div><h2>Autopiloto</h2><label class="check" for="a-on"><input type="checkbox" id="a-on" ${a.on ? 'checked' : ''}>Encendido</label><label class="check" for="a-fill"><input type="checkbox" id="a-fill" ${a.fill ? 'checked' : ''}>Rellenar agua automáticamente</label><div class="cols">${slider('a-ph', 'pH objetivo', 5, 7, .1, a.ph)}${slider('a-band', 'Banda muerta (±)', .05, .8, .05, a.band)}${slider('a-ml', 'Dosis de pH (mL)', 1, 20, 1, a.ml)}${slider('a-every', 'Revisar cada (h)', 1, 24, 1, a.every)}${slider('a-ec', 'EC mínima objetivo', .4, 4, .1, a.ec)}${slider('a-nut', 'Dosis de A y B (mL)', 0, 20, 1, a.nut)}</div><pre><code id="a-code"></code></pre></div></div>
    <div class="in"><small class="note">En el simulador, 1 mL de pH− o pH+ equivale a 1 meq (solución 1 N), y 1 mL de A más 1 mL de B por litro suben la EC 0.4. Los productos reales tienen otras concentraciones. Tu avance se guarda solo en este navegador.</small></div></section>`;
  fills(); paint(); bind();
}

function meter(name, val, unit, v, lo, hi, max, min = 0, ideal = '') {
  const pc = x => S.clamp((x - min) / (max - min), 0, 1) * 100, off = v < lo || v > hi;
  return `<div class="mt ${off ? 'off' : ''} ${ideal ? 'key' : ''}"><span>${name}${off ? (v < lo ? ', bajo' : ', alto') : ''}</span><p><b>${val}</b> <small>${unit}</small></p><div class="trk esc"><i style="left:${pc(lo)}%;width:${pc(hi) - pc(lo)}%"></i><u style="left:${pc(v)}%"></u></div>${ideal ? `<small>${ideal}</small>` : ''}</div>`;
}
function paint() {
  const s = sim, c = S.CROPS[s.crop], m = s.mission && Misiones.list.find(x => x.id === s.mission.id), p = S.ph(s), e = S.ec(s);
  $('#l-goal').innerHTML = m ? (s.mission.done ? `<p><b>Misión superada.</b> ${m.learn}</p>` : `<p>${m.brief}</p><p><b>Objetivo:</b> ${m.goal}</p><div class="held"><div class="prog"><i style="transform:scaleX(${s.mission.held / m.hold})"></i></div><span>${s.mission.held} de ${m.hold} h</span></div><details ${$('#l-goal details')?.open ? 'open' : ''}><summary>Ver una pista</summary>${m.hint}</details>`)
    : '<p>Modo libre: sin objetivo. Rompe cosas, deshaz y vuelve a probar.</p>';
  $('#l-pic').innerHTML = D.tank(s);
  $('#l-mts').innerHTML = meter('pH', p.toFixed(1), '', p, c.ph[1], c.ph[2], 9, 3, `Ideal de ${c.ph[1]} a ${c.ph[2]}`) + meter('EC', e.toFixed(2), 'mS/cm', e, c.ec[1], c.ec[2], Math.max(4, c.ec[2] * 1.4), 0, `Ideal de ${c.ec[1]} a ${c.ec[2]}`)
    + meter('Oxígeno', s.DO.toFixed(1), 'mg/L', s.DO, 5, 12, 12) + meter('Agua', s.W.toFixed(1), `de ${s.cap} L`, s.W, s.cap * .4, s.cap, s.cap)
    + meter('Peso', s.mass.toFixed(0), 'g por planta', s.mass, 0, c.max, c.max) + meter('Salud', Math.round(s.health * 100), '%', s.health * 100, 70, 100, 100);
  const d = S.diagnose(s);
  $('#l-say').innerHTML = `<p class="mut">Día ${Math.floor(s.t / 24)}, hora ${s.t % 24}. ${note}</p>` + (d.length ? d.slice(0, 2).map(x => `<h3>${x.title}</h3><p>${x.why} <b>${x.fix}</b></p>`).join('') : '<h3>Todo en orden</h3><p>Avanza el tiempo y vuelve a medir. La mejor corrección suele ser ninguna.</p>');
  const xf = h => 'día ' + (h / 24).toFixed(h % 24 ? 1 : 0), H = s.hist.length ? s.hist : [{ t: s.t, ph: p, ec: e, mass: s.mass }];
  const now = H.at(-1).t === s.t ? H.slice(0, -1) : H, col = (k, v) => [...now.map(x => [x.t, x[k]]), [s.t, v]];
  D.line($('#c-ph'), col('ph', p), { band: [c.ph[1], c.ph[2]], lo: 5, hi: 7, xf });
  D.line($('#c-ec'), col('ec', e), { band: [c.ec[1], c.ec[2]], lo: 0, xf });
  D.line($('#c-ma'), col('mass', s.mass), { lo: 0, xf, yf: 0 });
  $('#l-play').innerHTML = timer ? ic('pause') + 'Pausar' : ic('play') + 'Reproducir'; $('#l-undo').disabled = !undo.length;
  const a = s.auto;
  $('#a-code').textContent = `cada ${a.every} h:\n${a.fill ? '  rellenar_agua()\n' : ''}  si ec < ${(a.ec - .1).toFixed(1)}: dosificar(A_y_B, ${a.nut} mL)\n  si ph > ${(a.ph + a.band).toFixed(2)}: dosificar(acido, ${a.ml} mL)\n  si ph < ${(a.ph - a.band).toFixed(2)}: dosificar(base, ${a.ml} mL)`;
}
function bind() {
  const act = {
    nut: () => { S.addNutrient(sim, dose); return `Añadiste ${dose} mL de A y ${dose} mL de B.`; },
    acid: () => { S.addAcid(sim, dose); return `Añadiste ${dose} mL de pH−.`; },
    base: () => { S.addBase(sim, dose); return `Añadiste ${dose} mL de pH+.`; },
    fill: () => `Añadiste ${S.addWater(sim, sim.cap).toFixed(1)} L de agua.`,
    drain: () => { S.drain(sim, .25); return 'Vaciaste un 25 %.'; },
    change: () => { S.change(sim); return 'Agua nueva, sin nutrientes.'; },
  };
  view.onclick = e => {
    const b = e.target.closest('button'); if (!b || !$('#l-pic')) return;
    const { t, a } = b.dataset;
    if (b.dataset.dose) { dose = +b.dataset.dose; view.querySelectorAll('[data-dose]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if (t) { push(); note = ''; advance(+t); }
    else if (a) { push(); const p = S.ph(sim), c = S.ec(sim); note = act[a]() + ` pH ${p.toFixed(1)} → ${S.ph(sim).toFixed(1)}, EC ${c.toFixed(2)} → ${S.ec(sim).toFixed(2)}.`; }
    else if (b.id === 'l-play') { if (timer) stop(); else { push(); note = ''; timer = setInterval(() => { advance(3); paint(); if (!timer) keep(); }, 200); } }
    else if (b.id === 'l-undo') { stop(); sim = undo.pop(); note = 'Deshecho.'; const y = scrollY; lab(); scrollTo(0, y); keep(); return; }
    else if (b.id === 'l-reset') { begin(sim.mission?.id); return lab(); }
    else if (b.id === 'n-go') {
      stop(); undo = [];
      const num = (q, lo, hi) => S.clamp(Math.round(+$(q).value) || lo, lo, hi), crop = $('#n-crop').value, c = S.CROPS[crop];
      sim = S.create({ crop, water: $('#n-water').value, volume: num('#n-vol', 5, 200), plants: num('#n-n', 1, 20), temp: sim.temp, ppfd: sim.ppfd, hours: sim.hours, pump: sim.pump, auto: { ...sim.auto, on: false, ec: +((c.ecRec[0] + c.ecRec[1]) / 2).toFixed(1) } });
      note = 'Tanque nuevo, sin nutrientes.'; keep(); lab(); scrollTo(0, 0); return;
    } else return;
    paint(); keep();
  };
  view.oninput = e => {
    const i = e.target.id, v = e.target.type === 'checkbox' ? e.target.checked : +e.target.value;
    if (i.startsWith('s-')) sim[i.slice(2)] = v; else if (i.startsWith('a-')) sim.auto[i.slice(2)] = v; else return;
    const o = $('#' + i + '-v'); if (o) o.textContent = v;
    paint(); keep();
  };
  $('#l-mis').onchange = e => { begin(e.target.value); lab(); };
}

// --- Rutas --------------------------------------------------------------
function route() {
  stop(); view.onclick = view.oninput = null;
  const h = location.hash.slice(1), m = CURSO.find(x => x.id === h);
  if (m) lesson(m); else if (h === 'laboratorio') lab(); else if (h === 'lecciones') view.innerHTML = lessons().replace('<h2>Lecciones</h2>', '<h1>Lecciones</h1>'); else home();
  for (const t of view.querySelectorAll('table.stack')) for (const r of t.tBodies[0].rows) [...r.cells].forEach((c, i) => { c.dataset.l = t.rows[0].cells[i].textContent; });
  for (const a of document.querySelectorAll('.top nav a')) { if (a.hash === (m && h !== 'circuito' ? '#lecciones' : '#' + h)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  fills(); scrollTo(0, 0);
}
document.addEventListener('input', e => { if (e.target.type === 'range') fill(e.target); }, true);
document.addEventListener('click', e => { const a = e.target.closest('[data-mission]'); if (a) begin(a.dataset.mission); });
addEventListener('hashchange', () => { route(); view.focus({ preventScroll: true }); });
addEventListener('resize', () => { if ($('#l-pic')) paint(); });
route();
