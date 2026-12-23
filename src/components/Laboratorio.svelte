<script>
  import { onMount } from 'svelte';
  import S from '../sim.js';
  import D from '../dibujo.js';
  import Misiones from '../misiones.js';
  import ic from '../iconos.js';
  import { progreso, cargar, guardar, leer } from '../progreso.svelte.js';
  import Grupo from './Grupo.svelte';
  import Lienzo from './Lienzo.svelte';
  import Medidor from './Medidor.svelte';
  import Rango from './Rango.svelte';
  import Analisis from './Analisis.svelte';

  // El motor modifica el estado en el sitio: `refrescar` cambia la referencia para que Svelte lo note.
  let sim = $state.raw(null), antes = $state.raw([]), reloj = $state(null), dosis = $state(5), nota = $state(''), sal = $state('nitratoCa'), gramos = $state(5);
  let nuevo = $state({});   // formulario «Montar un tanque nuevo»
  const buscar = id => Misiones.list.find(m => m.id === id);
  const refrescar = () => { sim = { ...sim }; };
  const guardarSim = () => guardar(d => { d.sim = sim; });
  const recordar = () => { antes = [...antes.slice(-39), S.clone(sim)]; };
  const parar = () => { clearInterval(reloj); reloj = null; };
  const poner = s => { sim = S.completar(s); nuevo = { cultivo: s.crop, agua: s.waterType, litros: s.cap, plantas: s.plants }; };

  function empezar(id) {
    parar(); antes = []; nota = '';
    const m = buscar(id);
    poner(m ? Misiones.start(m) : S.create({ ec: 1.4, ph: 5.9 }));
    guardarSim();
  }
  function avanzar(h) {
    const estaba = sim.mission?.done;
    for (let i = 0; i < h && sim.health > 0; i++) { S.step(sim); if (Misiones.check(sim)) break; }
    if (sim.mission?.done && !estaba) { guardar(d => { d.done[sim.mission.id] = 1; }); parar(); }
    if (sim.health <= 0) parar();
    refrescar();
  }
  const saltar = h => { recordar(); nota = ''; avanzar(h); guardarSim(); };
  const ACCIONES = {
    nut: () => { S.addNutrient(sim, dosis); return `Añadiste ${dosis} mL de A y ${dosis} mL de B.`; },
    sal: () => { S.addSalt(sim, sal, gramos); return `Añadiste ${gramos} g de ${S.SALES[sal].nombre.toLowerCase()}.`; },
    acid: () => { S.addAcid(sim, dosis); return `Añadiste ${dosis} mL de pH−.`; },
    base: () => { S.addBase(sim, dosis); return `Añadiste ${dosis} mL de pH+.`; },
    fill: () => `Añadiste ${S.addWater(sim, sim.cap).toFixed(1)} L de agua.`,
    drain: () => { S.drain(sim, .25); return 'Vaciaste un 25 %.'; },
    change: () => { S.change(sim); return 'Agua nueva, sin nutrientes.'; },
  };
  function hacer(a) {
    recordar();
    const p = S.ph(sim), e = S.ec(sim), texto = ACCIONES[a]();
    nota = `${texto} pH ${p.toFixed(1)} → ${S.ph(sim).toFixed(1)}, EC ${e.toFixed(2)} → ${S.ec(sim).toFixed(2)}.`;
    refrescar(); guardarSim();
  }
  function reproducir() {
    if (reloj) { parar(); guardarSim(); return; }
    recordar(); nota = '';
    reloj = setInterval(() => { avanzar(3); if (!reloj) guardarSim(); }, 200);
  }
  function deshacer() {
    parar();
    poner(antes.at(-1)); antes = antes.slice(0, -1);
    nota = 'Deshecho.'; guardarSim();
  }
  function montar() {
    parar(); antes = [];
    const num = (v, lo, hi) => S.clamp(Math.round(+v) || lo, lo, hi), c = S.CROPS[nuevo.cultivo];
    poner(S.create({ crop: nuevo.cultivo, water: nuevo.agua, volume: num(nuevo.litros, 5, 200), plants: num(nuevo.plantas, 1, 20), temp: sim.temp, ppfd: sim.ppfd, hours: sim.hours, pump: sim.pump, auto: { ...sim.auto, on: false, ec: +((c.ecRec[0] + c.ecRec[1]) / 2).toFixed(1) } }));
    nota = 'Tanque nuevo, sin nutrientes.'; guardarSim(); scrollTo(0, 0);
  }
  const ajustar = (k, v) => { sim[k] = v; refrescar(); guardarSim(); };
  const auto = (k, v) => { sim.auto[k] = v; refrescar(); guardarSim(); };

  onMount(() => {
    cargar();
    const pedida = new URLSearchParams(location.search).get('mision'), guardada = leer().sim;
    if (buscar(pedida)) { empezar(pedida); history.replaceState(null, '', location.pathname); }   // recargar no reinicia la misión
    else if (guardada) poner(guardada);
    else empezar('primer-tanque');
    const salir = () => { if (reloj) { parar(); guardarSim(); } };
    const volver = e => { const s = e.persisted && leer().sim; if (s) { antes = []; poner(s); } };
    addEventListener('pagehide', salir); addEventListener('pageshow', volver);
    return () => { parar(); removeEventListener('pagehide', salir); removeEventListener('pageshow', volver); };
  });

  const c = $derived(sim && S.CROPS[sim.crop]), m = $derived(sim?.mission && buscar(sim.mission.id));
  const ph = $derived(sim && S.ph(sim)), ec = $derived(sim && S.ec(sim)), avisos = $derived(sim ? S.diagnose(sim).slice(0, 2) : []);
  const xf = h => 'día ' + (h / 24).toFixed(h % 24 ? 1 : 0);
  const serie = (k, v) => [...sim.hist.filter((x, i, H) => i < H.length - 1 || x.t !== sim.t).map(x => [x.t, x[k]]), [sim.t, v]];
  const codigo = $derived.by(() => {
    if (!sim) return '';
    const a = sim.auto;
    return `cada ${a.every} h:\n${a.fill ? '  rellenar_agua()\n' : ''}  si ec < ${(a.ec - .1).toFixed(1)}: dosificar(A_y_B, ${a.nut} mL)\n  si ph > ${(a.ph + a.band).toFixed(2)}: dosificar(acido, ${a.ml} mL)\n  si ph < ${(a.ph - a.band).toFixed(2)}: dosificar(base, ${a.ml} mL)`;
  });
</script>

{#snippet accion(a, texto)}<button type="button" onclick={() => hacer(a)}>{texto}</button>{/snippet}
{#snippet ajuste(k, label, min, max, step)}<Rango id="s-{k}" {label} {min} {max} {step} bind:value={() => sim[k], v => ajustar(k, v)} />{/snippet}
{#snippet piloto(k, label, min, max, step)}<Rango id="a-{k}" {label} {min} {max} {step} bind:value={() => sim.auto[k], v => auto(k, v)} />{/snippet}
{#snippet lista(o)}{#each Object.entries(o) as [k, v] (k)}<option value={k}>{v.name}</option>{/each}{/snippet}

{#if sim}
<h1 class="vh">Laboratorio</h1>
<section class="mis"><div class="in"><label for="l-mis">Misión<select id="l-mis" value={m?.id ?? ''} onchange={e => empezar(e.currentTarget.value)}><option value="">Modo libre</option>{#each Misiones.list as x (x.id)}<option value={x.id}>{x.title}{progreso.done[x.id] ? ' (superada)' : ''}</option>{/each}</select></label>
  <div>{#if !m}<p>Modo libre: sin objetivo. Rompe cosas, deshaz y vuelve a probar.</p>
    {:else if sim.mission.done}<p><b>Misión superada.</b> {m.learn}</p>
    {:else}<p>{m.brief}</p><p><b>Objetivo:</b> {m.goal}</p><div class="held"><div class="prog"><i style:transform="scaleX({sim.mission.held / m.hold})"></i></div><span>{sim.mission.held} de {m.hold} h</span></div>{#key m.id}<details><summary>Ver una pista</summary>{m.hint}</details>{/key}{/if}</div></div></section>
<section class="labs"><div class="in lab"><div><div class="pic">{@html D.tank(sim)}</div>
    <div class="time"><button type="button" class="go" onclick={reproducir}>{@html ic(reloj ? 'pause' : 'play')}{reloj ? 'Pausar' : 'Reproducir'}</button><div class="seg" role="group" aria-label="Avanzar el tiempo"><button type="button" onclick={() => saltar(1)}>+1 hora</button><button type="button" onclick={() => saltar(24)}>+1 día</button><button type="button" onclick={() => saltar(168)}>+1 semana</button></div><div class="row quiet"><button type="button" disabled={!antes.length} onclick={deshacer}>{@html ic('undo')}Deshacer</button><button type="button" onclick={() => empezar(sim.mission?.id)}>{@html ic('reset')}Reiniciar</button></div></div></div>
  <div><div class="mts">
      <Medidor nombre="pH" valor={ph.toFixed(1)} v={ph} lo={c.ph[1]} hi={c.ph[2]} max={9} min={3} ideal="Ideal de {c.ph[1]} a {c.ph[2]}" />
      <Medidor nombre="EC" valor={ec.toFixed(2)} unidad="mS/cm" v={ec} lo={c.ec[1]} hi={c.ec[2]} max={Math.max(4, c.ec[2] * 1.4)} ideal="Ideal de {c.ec[1]} a {c.ec[2]}" />
      <Medidor nombre="Oxígeno" valor={sim.DO.toFixed(1)} unidad="mg/L" v={sim.DO} lo={5} hi={12} max={12} />
      <Medidor nombre="Agua" valor={sim.W.toFixed(1)} unidad="de {sim.cap} L" v={sim.W} lo={sim.cap * .4} hi={sim.cap} max={sim.cap} />
      <Medidor nombre="Peso" valor={sim.mass.toFixed(0)} unidad="g por planta" v={sim.mass} lo={0} hi={c.max} max={c.max} />
      <Medidor nombre="Salud" valor={Math.round(sim.health * 100)} unidad="%" v={sim.health * 100} lo={70} hi={100} max={100} /></div>
    <div class="act"><div class="grp"><span>Dosificar</span><Grupo class="seg" etiqueta="Tamaño de la dosis" opciones={[1, 5, 20].map(x => [x, x + ' mL'])} bind:value={dosis} />
        <div class="trio">{@render accion('nut', 'Nutriente A y B')}{@render accion('acid', 'pH−')}{@render accion('base', 'pH+')}</div></div>
      <div class="grp"><span>Agua</span><div class="trio">{@render accion('fill', 'Rellenar')}{@render accion('drain', 'Vaciar 25 %')}{@render accion('change', 'Cambiar toda')}</div></div></div>
    <div class="say" aria-live="polite"><p class="mut">Día {Math.floor(sim.t / 24)}, hora {sim.t % 24}. {nota}</p>{#each avisos as x (x.title)}<h3>{x.title}</h3><p>{x.why} <b>{x.fix}</b></p>{:else}<h3>Todo en orden</h3><p>Avanza el tiempo y vuelve a medir. La mejor corrección suele ser ninguna.</p>{/each}</div></div></div></section>
<section class="labs"><div class="in"><div class="wid nutr">
  <Analisis datos={S.analisis(sim)} vivo={sim.health > 0} />
  <div><h2>Añadir una sola sal</h2><p>Corrige un nutriente sin tocar los demás. Mira qué más lleva cada una.</p>
    <label for="l-sal">Sal<select id="l-sal" bind:value={sal}>{#each Object.entries(S.SALES) as [k, x] (k)}<option value={k}>{x.nombre} ({Object.keys(x.pct).join(' + ')})</option>{/each}</select></label>
    <div class="row"><Grupo class="seg" etiqueta="Gramos de sal" opciones={[1, 5, 10].map(x => [x, x + ' g'])} bind:value={gramos} />{@render accion('sal', 'Añadir al tanque')}</div></div></div></div></section>
<section class="labs"><div class="in charts"><div class="main"><h3>pH</h3><Lienzo aria-label="Historial de pH" pintar={svg => D.line(svg, serie('ph', ph), { band: [c.ph[1], c.ph[2]], lo: 5, hi: 7, xf })} /></div><div><h3>EC (mS/cm)</h3><Lienzo aria-label="Historial de EC" pintar={svg => D.line(svg, serie('ec', ec), { band: [c.ec[1], c.ec[2]], lo: 0, xf })} /></div><div><h3>Peso por planta (g)</h3><Lienzo aria-label="Historial de peso" pintar={svg => D.line(svg, serie('mass', sim.mass), { lo: 0, xf, yf: 0 })} /></div></div></section>
<section class="labs"><div class="in set"><div><h2>Ambiente y tanque</h2><div class="cols">{@render ajuste('temp', 'Agua (°C)', 10, 34, 1)}{@render ajuste('ppfd', 'Luz (PPFD)', 0, 800, 10)}{@render ajuste('hours', 'Horas de luz', 0, 24, 1)}<label class="check" for="s-pump"><input type="checkbox" id="s-pump" bind:checked={() => sim.pump, v => ajustar('pump', v)}>Aireador encendido</label></div>
    <h3 class="sub">Montar un tanque nuevo</h3><div class="cols"><label for="n-crop">Cultivo<select id="n-crop" bind:value={nuevo.cultivo}>{@render lista(S.CROPS)}</select></label><label for="n-water">Agua<select id="n-water" bind:value={nuevo.agua}>{@render lista(S.WATERS)}</select></label><label for="n-vol">Litros<input type="number" id="n-vol" min="5" max="200" bind:value={nuevo.litros}></label><label for="n-n">Plantas<input type="number" id="n-n" min="1" max="20" bind:value={nuevo.plantas}></label></div><button type="button" id="n-go" onclick={montar}>Crear en modo libre</button></div>
  <div><h2>Autopiloto</h2><label class="check" for="a-on"><input type="checkbox" id="a-on" bind:checked={() => sim.auto.on, v => auto('on', v)}>Encendido</label><label class="check" for="a-fill"><input type="checkbox" id="a-fill" bind:checked={() => sim.auto.fill, v => auto('fill', v)}>Rellenar agua automáticamente</label><div class="cols">{@render piloto('ph', 'pH objetivo', 5, 7, .1)}{@render piloto('band', 'Banda muerta (±)', .05, .8, .05)}{@render piloto('ml', 'Dosis de pH (mL)', 1, 20, 1)}{@render piloto('every', 'Revisar cada (h)', 1, 24, 1)}{@render piloto('ec', 'EC mínima objetivo', .4, 4, .1)}{@render piloto('nut', 'Dosis de A y B (mL)', 0, 20, 1)}</div><pre><code>{codigo}</code></pre></div></div>
  <div class="in"><small class="note">En el simulador, 1 mL de pH− o pH+ equivale a 1 meq (solución 1 N), y 1 mL de A más 1 mL de B por litro suben la EC 0.4. Los productos reales tienen otras concentraciones. Los umbrales de cada nutriente son aproximados y no se simula la toxicidad por exceso de uno solo. Tu avance se guarda solo en este navegador.</small></div></section>
{/if}
