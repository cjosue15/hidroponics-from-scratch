<script>
  import D from '../dibujo.js';
  import Planta from './experimentos/Planta.svelte';
  // Cada caso: [texto, aspecto de la planta (null: sin dibujo), índice correcto, opciones, explicación]
  // `dibujo(i)` sustituye a la planta; `pregunta` completa el título
  let { casos, fallo, pregunta = '¿cuál es la causa?', dibujo } = $props();
  let i = $state(0), marcas = $state({}), ultima = $state(null);
  const [texto, ids, ok, opciones, porque] = $derived(casos[i]);
  const elegir = j => { marcas[j] = true; ultima = j; };
  const siguiente = () => { i = (i + 1) % casos.length; marcas = {}; ultima = null; };
</script>
<h3>Caso {i + 1} de {casos.length}: {pregunta}</h3>
<div class={{ case: ids || dibujo }}>{#if dibujo}{@render dibujo(i)}{:else if ids}<Planta aspecto={Array.isArray(ids) ? D.look(ids, 1) : { ...D.look([], 1), ...ids }} etiqueta="Planta enferma" />{/if}
  <div><p><b>{texto}</b></p><div class="opt">{#each opciones as t, j (i + '-' + j)}<button type="button" class={{ right: marcas[j] && j === ok, wrong: marcas[j] && j !== ok }} onclick={() => elegir(j)}>{t}</button>{/each}</div>
    <p class="fb" aria-live="polite">{ultima === null ? '' : ultima === ok ? porque : fallo}</p>
    {#if marcas[ok]}<button type="button" class="go" onclick={siguiente}>{i < casos.length - 1 ? 'Siguiente caso' : 'Volver al primero'}</button>{/if}</div></div>
