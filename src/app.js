// Navegación, progreso y laboratorio.
import './style.css';
import S from './sim.js';
import D from './dibujo.js';
import Misiones from './misiones.js';
import Widgets from './widgets.js';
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

// --- Inicio y lista -----------------------------------------------------
function lessons() {
  const n = CURSO.filter(passed).length, m = Misiones.list.filter(x => store.d.done[x.id]).length;
  return `<section class="band" id="lista"><div class="in"><h2>Lecciones</h2><p class="mut" style="margin:.5em 0 0">${n} de ${CURSO.length} completadas. Algo más de dos horas de lectura y práctica en total.</p><div class="prog"><i style="width:${n / CURSO.length * 100}%"></i></div>
    <ul class="list">${CURSO.map(x => `<li><a href="#${x.id}"><b>${x.title}</b><span class="st ${passed(x) ? 'ok' : ''}">${passed(x) ? '✓ Hecha' : x.min + ' min'}</span><span>${x.lead}</span></a></li>`).join('')}</ul></div></section>
    <section class="band blue"><div class="in"><h2>Misiones del laboratorio</h2><p class="mut" style="margin:.5em 0 0">${m} de ${Misiones.list.length} superadas</p>
    <ul class="list">${Misiones.list.map(x => `<li><a href="#laboratorio" data-mission="${x.id}"><b>${x.title}</b><span class="st ${store.d.done[x.id] ? 'ok' : ''}">${store.d.done[x.id] ? '✓ Superada' : 'Practicar'}</span><span>${x.goal}</span></a></li>`).join('')}</ul></div></section>
    <section class="band"><div class="in"><h2>Fuentes y límites</h2><p style="margin-top:.8em">Los rangos de cultivo se contrastaron con guías universitarias. El simulador usa química real del pH simplificada, pero el crecimiento y los daños son aproximados: sirve para entender causas y efectos, no para predecir tu cosecha.</p><ul>${FUENTES.map(f => `<li><a href="${f[1]}">${f[0]}</a>. ${f[2]}.</li>`).join('')}</ul></div></section>`;
}
function home() {
  const next = CURSO.find(m => !passed(m)) || CURSO[0], first = next === CURSO[0];
  view.innerHTML = `<section class="hero band"><div class="in"><div><h1>Aprende a cultivar en agua sin mojarte las manos</h1><p>Doce lecciones cortas y un tanque virtual donde puedes equivocarte gratis: mide, dosifica, avanza el tiempo y mira qué le pasa a la planta.</p><div class="row"><a class="btn go" href="#${next.id}">${first ? 'Empezar el curso' : 'Continuar: ' + next.title}</a><a class="btn" href="#laboratorio">Abrir el laboratorio</a></div></div>
    ${D.tank(S.create({ mass: 105, plants: 3, ec: 1.4, ph: 5.9 }), true)}</div></section>` + lessons();
}

// --- Lección ------------------------------------------------------------
function lesson(m) {
  const i = CURSO.indexOf(m), prev = CURSO[i - 1], next = CURSO[i + 1], mi = m.mission && Misiones.list.find(x => x.id === m.mission);
  view.innerHTML = `<section class="lh band"><div class="les"><small>Lección ${i + 1} de ${CURSO.length}, ${m.min} min</small><h1 style="margin-top:.2em">${m.title}</h1><p>${m.lead}</p></div></section>
    <section class="band"><div class="les">${m.w ? '<div class="wid" id="wid"></div>' : ''}<article>${m.html}</article>
    ${mi ? `<div class="wid" style="margin-top:32px"><h3>Practícalo: ${mi.title}</h3><p>${mi.brief}</p><a class="btn go" href="#laboratorio" data-mission="${mi.id}">Abrir esta misión</a></div>` : ''}
    <h2 style="margin:40px 0 18px">Comprueba lo que sabes</h2><div id="quiz">${m.quiz.map(([q, o], n) => `<fieldset data-n="${n}"><legend>${q}</legend><div class="opt">${o.map((t, j) => `<button type="button" data-j="${j}">${t}</button>`).join('')}</div><p class="fb" aria-live="polite"></p></fieldset>`).join('')}</div>
    <nav class="pn" aria-label="Lecciones">${prev ? `<a class="btn" href="#${prev.id}">← ${prev.title}</a>` : '<span></span>'}${next ? `<a class="btn go" href="#${next.id}">${next.title} →</a>` : '<a class="btn go" href="#lecciones">Ver todas las lecciones</a>'}</nav></div></section>`;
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
  view.innerHTML = `<section class="mis band"><div class="in"><label for="l-mis">Misión<select id="l-mis"><option value="">Modo libre</option>${Misiones.list.map(m => `<option value="${m.id}" ${sim.mission?.id === m.id ? 'selected' : ''}>${store.d.done[m.id] ? '✓ ' : ''}${m.title}</option>`).join('')}</select></label><div id="l-goal"></div></div></section>
  <section class="band" style="padding-top:22px"><h1 style="position:absolute;clip-path:inset(50%);height:1px;overflow:hidden">Laboratorio</h1><div class="in lab"><div class="pic"><div id="l-pic"></div><div class="row" style="margin-top:12px"><button type="button" data-t="1">+1 hora</button><button type="button" data-t="24">+1 día</button><button type="button" data-t="168">+1 semana</button><button type="button" class="go" id="l-play">Reproducir</button></div></div>
    <div><div class="mts" id="l-mts"></div>
    <div class="act"><div class="row" role="group" aria-label="Tamaño de la dosis"><span class="mut">Dosis</span>${[1, 5, 20].map(x => `<button type="button" data-dose="${x}" aria-pressed="${x === dose}">${x} mL</button>`).join('')}</div>
    <div class="row"><button type="button" data-a="nut">Nutriente A y B</button><button type="button" data-a="acid">pH−</button><button type="button" data-a="base">pH+</button></div>
    <div class="row"><button type="button" data-a="fill">Rellenar con agua</button><button type="button" data-a="drain">Vaciar 25 %</button><button type="button" data-a="change">Cambiar toda el agua</button></div>
    <div class="row"><button type="button" id="l-undo">Deshacer</button><button type="button" id="l-reset">Reiniciar</button></div></div>
    <div class="say" id="l-say" aria-live="polite"></div></div></div></section>
  <section class="band blue"><div class="in charts"><div><h3>pH</h3><svg id="c-ph" role="img" aria-label="Historial de pH"></svg></div><div><h3>EC (mS/cm)</h3><svg id="c-ec" role="img" aria-label="Historial de EC"></svg></div><div><h3>Peso por planta (g)</h3><svg id="c-ma" role="img" aria-label="Historial de peso"></svg></div></div></section>
  <section class="band"><div class="in set"><div><h2>Ambiente y tanque</h2><div class="cols">${slider('s-temp', 'Agua (°C)', 10, 34, 1, sim.temp)}${slider('s-ppfd', 'Luz (PPFD)', 0, 800, 10, sim.ppfd)}${slider('s-hours', 'Horas de luz', 0, 24, 1, sim.hours)}<label class="check" for="s-pump"><input type="checkbox" id="s-pump" ${sim.pump ? 'checked' : ''}>Aireador encendido</label></div>
    <h3>Montar un tanque nuevo</h3><div class="cols"><label for="n-crop">Cultivo<select id="n-crop">${options(S.CROPS, sim.crop)}</select></label><label for="n-water">Agua<select id="n-water">${options(S.WATERS, sim.waterType)}</select></label><label for="n-vol">Litros<input type="number" id="n-vol" min="5" max="200" value="${sim.cap}"></label><label for="n-n">Plantas<input type="number" id="n-n" min="1" max="20" value="${sim.plants}"></label></div><button type="button" id="n-go" style="margin-top:12px">Crear en modo libre</button></div>
    <div><h2>Autopiloto</h2><label class="check" for="a-on"><input type="checkbox" id="a-on" ${a.on ? 'checked' : ''}>Encendido</label><label class="check" for="a-fill"><input type="checkbox" id="a-fill" ${a.fill ? 'checked' : ''}>Rellenar agua automáticamente</label><div class="cols">${slider('a-ph', 'pH objetivo', 5, 7, .1, a.ph)}${slider('a-band', 'Banda muerta (±)', .05, .8, .05, a.band)}${slider('a-ml', 'Dosis de pH (mL)', 1, 20, 1, a.ml)}${slider('a-every', 'Revisar cada (h)', 1, 24, 1, a.every)}${slider('a-ec', 'EC mínima objetivo', .4, 4, .1, a.ec)}${slider('a-nut', 'Dosis de A y B (mL)', 0, 20, 1, a.nut)}</div><pre style="margin-top:14px"><code id="a-code"></code></pre></div></div>
    <div class="in"><small>En el simulador, 1 mL de pH− o pH+ equivale a 1 meq (solución 1 N), y 1 mL de A más 1 mL de B por litro suben la EC 0.4. Los productos reales tienen otras concentraciones. Tu avance se guarda solo en este navegador.</small></div></section>`;
  paint(); bind();
}

function meter(name, val, unit, v, lo, hi, max, min = 0) {
  const pc = x => S.clamp((x - min) / (max - min), 0, 1) * 100, off = v < lo || v > hi;
  return `<div class="mt ${off ? 'off' : ''}"><span>${name}${off ? (v < lo ? ', bajo' : ', alto') : ''}</span><b>${val}</b> <small>${unit}</small><div class="trk"><i style="left:${pc(lo)}%;width:${pc(hi) - pc(lo)}%"></i><u style="left:calc(${pc(v)}% - 1px)"></u></div></div>`;
}
function paint() {
  const s = sim, c = S.CROPS[s.crop], m = s.mission && Misiones.list.find(x => x.id === s.mission.id), p = S.ph(s), e = S.ec(s);
  $('#l-goal').innerHTML = m ? (s.mission.done ? `<p><b>Misión superada.</b> ${m.learn}</p>` : `<p>${m.brief}</p><p><b>Objetivo:</b> ${m.goal}</p><div class="prog"><i style="width:${s.mission.held / m.hold * 100}%"></i></div><p>${s.mission.held} de ${m.hold} h</p><details ${$('#l-goal details')?.open ? 'open' : ''}><summary>Ver una pista</summary>${m.hint}</details>`)
    : '<p>Modo libre: sin objetivo. Rompe cosas, deshaz y vuelve a probar.</p>';
  $('#l-pic').innerHTML = D.tank(s);
  $('#l-mts').innerHTML = meter('pH', p.toFixed(1), '', p, c.ph[1], c.ph[2], 9, 3) + meter('EC', e.toFixed(2), 'mS/cm', e, c.ec[1], c.ec[2], Math.max(4, c.ec[2] * 1.4))
    + meter('Oxígeno', s.DO.toFixed(1), 'mg/L', s.DO, 5, 12, 12) + meter('Agua', s.W.toFixed(1), `de ${s.cap} L`, s.W, s.cap * .4, s.cap, s.cap)
    + meter('Peso', s.mass.toFixed(0), 'g por planta', s.mass, 0, c.max, c.max) + meter('Salud', Math.round(s.health * 100), '%', s.health * 100, 70, 100, 100);
  const d = S.diagnose(s);
  $('#l-say').innerHTML = `<p class="mut">Día ${Math.floor(s.t / 24)}, hora ${s.t % 24}. ${note}</p>` + (d.length ? d.slice(0, 2).map(x => `<h3>${x.title}</h3><p>${x.why} <b>${x.fix}</b></p>`).join('') : '<h3>Todo en orden</h3><p>Avanza el tiempo y vuelve a medir. La mejor corrección suele ser ninguna.</p>');
  const xf = h => 'día ' + (h / 24).toFixed(h % 24 ? 1 : 0), H = s.hist.length ? s.hist : [{ t: s.t, ph: p, ec: e, mass: s.mass }];
  const now = H.at(-1).t === s.t ? H.slice(0, -1) : H, col = (k, v) => [...now.map(x => [x.t, x[k]]), [s.t, v]];
  D.line($('#c-ph'), col('ph', p), { band: [c.ph[1], c.ph[2]], lo: 5, hi: 7, xf });
  D.line($('#c-ec'), col('ec', e), { band: [c.ec[1], c.ec[2]], lo: 0, xf });
  D.line($('#c-ma'), col('mass', s.mass), { lo: 0, xf, yf: 0 });
  $('#l-play').textContent = timer ? 'Pausar' : 'Reproducir'; $('#l-undo').disabled = !undo.length;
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
  if (m) lesson(m); else if (h === 'laboratorio') lab(); else if (h === 'lecciones') view.innerHTML = lessons(); else home();
  for (const t of view.querySelectorAll('table.stack')) for (const r of t.tBodies[0].rows) [...r.cells].forEach((c, i) => { c.dataset.l = t.rows[0].cells[i].textContent; });
  for (const a of document.querySelectorAll('.top nav a')) { if (a.hash === (m ? '#lecciones' : '#' + h)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  scrollTo(0, 0);
}
document.addEventListener('click', e => { const a = e.target.closest('[data-mission]'); if (a) begin(a.dataset.mission); });
addEventListener('hashchange', () => { route(); view.focus({ preventScroll: true }); });
addEventListener('resize', () => { if ($('#l-pic')) paint(); });
route();
