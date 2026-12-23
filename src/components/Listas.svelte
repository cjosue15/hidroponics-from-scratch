<script>
  import { onMount } from 'svelte';
  import Misiones from '../misiones.js';
  import ic from '../iconos.js';
  import { FUENTES } from '../datos.js';
  import { progreso, aprobada, cargar } from '../progreso.svelte.js';
  import { leccion, laboratorio, cultivo } from '../rutas.js';
  let { lecciones, cultivos = [], principal = false } = $props();   // principal: la lista es la página entera
  onMount(cargar);
  const hechas = $derived(lecciones.filter(aprobada).length);
  const superadas = $derived(Misiones.list.filter(m => progreso.done[m.id]).length);
  const sig = $derived(lecciones.find(l => !aprobada(l)));
</script>

<section class="band" id="lista"><div class="in split"><div class="side"><svelte:element this={principal ? 'h1' : 'h2'}>Lecciones</svelte:element><p class="mut">{hechas} de {lecciones.length} completadas</p><p class="mut">Unas tres horas de lectura y práctica en total</p></div>
  <ol class="list">{#each lecciones as l, i (l.id)}<li class={{ done: aprobada(l), next: l === sig }}><a href={leccion(l.id)}><span class="no">{i + 1}</span><span><b>{l.titulo}</b><span class="lead">{l.resumen}</span></span>{#if aprobada(l)}<span class="st ok">{@html ic('check')}Hecha</span>{:else}<span class="st">{l.minutos} min</span>{/if}</a></li>{/each}</ol></div></section>
<section class="band"><div class="in split"><div class="side"><h2>Misiones del laboratorio</h2><p class="mut">{superadas} de {Misiones.list.length} superadas</p></div>
  <ul class="cards">{#each Misiones.list as m (m.id)}<li><a href={laboratorio(m.id)}><b>{m.title}</b><span class="lead">{m.goal.replace(/\.$/, '')}</span>{#if progreso.done[m.id]}<span class="st ok">{@html ic('check')}Superada</span>{:else}<span class="st">Practicar{@html ic('next')}</span>{/if}</a></li>{/each}</ul></div></section>
{#if cultivos.length}<section class="band"><div class="in split"><div class="side"><h2>Fichas de cultivo</h2><p class="mut">Una hortaliza concreta, de la semilla a la cosecha</p></div>
  <ul class="cards">{#each cultivos as c (c.id)}<li><a href={cultivo(c.id)}><b>{c.nombre}</b><span class="lead">{c.resumen}</span><span class="st">Ver ficha{@html ic('next')}</span></a></li>{/each}</ul></div></section>{/if}
<section class="band"><div class="in split"><div class="side"><h2>Fuentes y límites</h2></div><div><p>Los rangos de cultivo se contrastaron con guías universitarias. El simulador usa química real del pH simplificada, pero el crecimiento y los daños son aproximados: sirve para entender causas y efectos, no para predecir tu cosecha.</p><ul class="src">{#each FUENTES as [titulo, url, que] (url)}<li><a href={url}>{titulo}</a><small>{que}</small></li>{/each}</ul></div></div></section>
