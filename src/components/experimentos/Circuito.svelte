<script>
  import { BOMBAS, BASE, solve } from '../../circuito.js';
  import { AVERIAS, dibujar, curva } from '../../taller.js';
  import { MATERIALES } from '../../datos.js';
  import Grupo from '../Grupo.svelte';
  import Lienzo from '../Lienzo.svelte';
  import ListaMateriales from '../ListaMateriales.svelte';
  import Rango from '../Rango.svelte';
  // [campo, nombre, mínimo, máximo, paso, unidad]
  const CONTROLES = [['height', 'Altura a subir', .3, 2.5, .1, 'm'], ['valve', 'Válvula abierta', 20, 100, 5, '%'], ['dia', 'Manguera, interior', 10, 25, 1, 'mm'], ['length', 'Largo de manguera', 1, 12, .5, 'm'], ['channels', 'Canales', 1, 10, 1, ''], ['chLen', 'Largo de cada canal', 1, 4, .5, 'm'], ['slope', 'Pendiente', .5, 4, .5, '%'], ['ret', 'Retorno, interior', 16, 63, 1, 'mm'], ['tank', 'Solución en el depósito', 10, 200, 5, 'L']];
  let ajustes = $state({ ...BASE }), averia = $state('nada');
  const o = $derived({ ...ajustes, ...AVERIAS.find(a => a[0] === averia)[2] });
  const r = $derived(solve(o));
  const datos = $derived([['Caudal total', `${r.q.toFixed(1)} L/min (${Math.round(r.q * 60)} L/h)`], ['Altura perdida por rozamiento', `${r.friction.toFixed(2)} m`], ['Capacidad del retorno', `${r.cap.toFixed(1)} L/min`], ['Vuelve al parar la bomba', `unos ${r.back.toFixed(1)} L: deja ese hueco libre`], ['Lechugas que admite el depósito', `unas ${Math.floor(o.tank / 4)}, a 4 L por planta (caben ${o.channels * Math.floor(o.chLen * 5)} en los canales)`], ['El depósito circula entero', r.q > 0 ? `${r.turns.toFixed(1)} veces por hora` : 'no circula'], ['Consumo', `${r.kwh.toFixed(0)} kWh al mes, siempre encendida`]]);
</script>
<h3>Diseña el circuito y luego rómpelo</h3>
<div class="taller"><div><div class="pic">{@html dibujar(o, r)}</div>
    <Grupo class="seg" etiqueta="Provocar una avería" opciones={AVERIAS} bind:value={averia} /></div>
  <div><div class="read"><p class="big">{r.per.toFixed(1)}</p><p class="mut">L/min en cada canal<br>ideal de 1 a 2</p></div>
    <div id="c-say" aria-live="polite">{#each r.issues as i (i.id)}<p><b>{i.title}.</b> {i.text}</p>{:else}<p><b>Circuito equilibrado.</b> El agua sube, moja las raíces con una película fina y vuelve sin desbordar.</p>{/each}</div>
    <div class="cols"><label for="c-pump" class="wide">Bomba (caudal y altura máximos)<select id="c-pump" bind:value={ajustes.pump}>{#each Object.entries(BOMBAS) as [k, b] (k)}<option value={k}>{b.name}</option>{/each}</select></label>
      {#each CONTROLES as [k, label, min, max, step, unidad] (k)}<Rango id="c-{k}" {label} {min} {max} {step} {unidad} bind:value={ajustes[k]} />{/each}</div></div></div>
<h3 class="sub">Por qué sale ese caudal</h3>
<p>La línea continua es lo que la bomba puede dar. La discontinua es lo que pide tu circuito: altura más rozamiento. Trabaja donde se cruzan.</p>
<div class="curva"><Lienzo pintar={svg => curva(svg, o, r)} aria-label="Curva de la bomba y del circuito" /><dl>{#each datos as [a, b] (a)}<dt>{a}</dt><dd>{b}</dd>{/each}</dl></div>
<p><small>Bombas genéricas y pérdidas estimadas. Para comprar, usa la curva del fabricante y deja un margen del 25 al 50 %.</small></p>
<h3 class="sub">Lista de materiales</h3>
<ListaMateriales materiales={MATERIALES} clave="cir" />
