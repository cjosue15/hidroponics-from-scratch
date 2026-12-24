<script>
  import { BASE, CASOS, COSECHA, DECISIONES, ENVASES, LUGARES, durar, enDias } from '../../poscosecha.js';
  import Casos from '../Casos.svelte';
  import Despensa from '../Despensa.svelte';
  import Grupo from '../Grupo.svelte';
  const LISTA = CASOS.map(c => [c.texto, null, c.correcta, DECISIONES.map(d => d[0]), c.porque]);
  let o = $state({ ...BASE });
  const r = $derived(durar(o));
</script>
{#snippet dibujo(i)}<Despensa o={CASOS[i].o} etiqueta="Cómo está guardado en este caso" />{/snippet}
<h3>¿Cuántos días dura?</h3>
<div class="taller"><div class="pic"><Despensa {o} etiqueta="{COSECHA[o.cultivo].nombre} al tercer día. {r.titulo}" /></div>
  <div class="riego"><Grupo class="seg" etiqueta="Cultivo" opciones={Object.entries(COSECHA).map(([k, v]) => [k, v.nombre])} bind:value={o.cultivo} />
    <div class="cols"><label for="p-lugar">Dónde lo guardas<select id="p-lugar" bind:value={o.lugar}>{#each Object.entries(LUGARES) as [k, v] (k)}<option value={k}>{v.nombre} ({v.t} °C)</option>{/each}</select></label>
      <label for="p-envase">Envase<select id="p-envase" bind:value={o.envase}>{#each Object.entries(ENVASES) as [k, t] (k)}<option value={k}>{t}</option>{/each}</select></label></div>
    <div class="marcas"><label class="check" for="p-mojado"><input type="checkbox" id="p-mojado" bind:checked={o.mojado}><span>Guardado mojado</span></label>
      <label class="check" for="p-vecino"><input type="checkbox" id="p-vecino" bind:checked={o.vecino}><span>Junto a tomates maduros</span></label>
      {#if o.cultivo === 'lechuga'}<label class="check" for="p-raiz"><input type="checkbox" id="p-raiz" bind:checked={o.raiz}><span>Con la raíz puesta</span></label>{/if}</div>
    <div class="veredicto" aria-live="polite"><p class="dura">Dura {enDias(r.dias)}</p><p><b>{r.titulo}.</b> {r.texto}</p></div></div></div>
<p class="medidas"><small>Días orientativos para comparar, no una garantía. En frío se apoyan en guías publicadas; en la mesa y con cada envase son estimaciones del curso. Si huele mal, está viscoso o tiene moho, tíralo aunque no hayan pasado.</small></p>
<div class="sub corte"><Casos casos={LISTA} pregunta="¿qué cambias primero?" {dibujo} fallo="Mira la temperatura, el envase, el agua y los vecinos. ¿Cuál es el problema principal? Prueba otra." /></div>
