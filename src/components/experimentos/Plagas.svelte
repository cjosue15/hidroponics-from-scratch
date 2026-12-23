<script>
  import D from '../../dibujo.js';
  import { CASOS, REVISIONES, MINIMO } from '../../plagas.js';
  import Lupa from '../Lupa.svelte';
  import Planta from './Planta.svelte';
  let i = $state(0), vistas = $state([]), marcas = $state({ causa: [], medida: [] });
  const c = $derived(CASOS[i]);
  const aspecto = $derived(Array.isArray(c.aspecto) ? D.look(c.aspecto, 1) : { ...D.look([], 1), ...c.aspecto });
  const actual = $derived(vistas.at(-1)), hallazgo = $derived(actual && c.hallazgos[actual]);
  const faltan = $derived(MINIMO - vistas.length);
  const acertada = p => marcas[p].includes(c[p][1]);
  const mensaje = p => !marcas[p].length ? '' : acertada(p) ? c[p][2] : c[p][3];
  // La última revisión pulsada pasa al final: es la que se muestra
  const revisar = k => { vistas = [...vistas.filter(v => v !== k), k]; };
  const elegir = (p, j) => { if (!acertada(p)) marcas[p] = [...marcas[p], j]; };
  const siguiente = () => { i = (i + 1) % CASOS.length; vistas = []; marcas = { causa: [], medida: [] }; };
</script>
{#snippet pregunta(p, titulo)}
  <fieldset><legend>{titulo}</legend><div class="opt">{#each c[p][0] as t, j (i + p + j)}{@const m = marcas[p].includes(j)}<button type="button" class={{ right: m && j === c[p][1], wrong: m && j !== c[p][1] }} onclick={() => elegir(p, j)}>{t}</button>{/each}</div>
    <p class="fb" aria-live="polite">{mensaje(p)}</p></fieldset>
{/snippet}
<h3>Caso {i + 1} de {CASOS.length}: investiga antes de actuar</h3>
<div class="inv"><div class="pic">{#if hallazgo?.[1]}<Lupa id={hallazgo[1]} etiqueta="Lo que se ve con lupa: {hallazgo[0]}" />{:else}<Planta {aspecto} etiqueta="Planta con síntomas" />{/if}</div>
  <div><p><b>{c.texto}</b></p>
    <div class="row" role="group" aria-label="Qué revisar">{#each REVISIONES as [k, t] (k)}<button type="button" aria-pressed={k === actual} class={{ vista: vistas.includes(k) }} onclick={() => revisar(k)}>{t}</button>{/each}</div>
    <p class="hallazgo" aria-live="polite">{hallazgo ? hallazgo[0] : 'Elige qué revisar primero.'}</p>
    {#if faltan > 0}<p class="mut">{faltan === 1 ? 'Haz una revisión más' : `Haz al menos ${faltan} revisiones`} para proponer una causa.</p>
    {:else}{@render pregunta('causa', '¿Cuál es la causa?')}{#if acertada('causa')}{@render pregunta('medida', '¿Qué haces primero?')}{/if}
      {#if acertada('medida')}<button type="button" class="go" onclick={siguiente}>{i < CASOS.length - 1 ? 'Siguiente caso' : 'Volver al primero'}</button>{/if}{/if}</div></div>
