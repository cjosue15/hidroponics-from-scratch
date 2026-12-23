<script>
  import Grupo from './Grupo.svelte';
  import Guia from './Guia.svelte';
  import Roseta from './Roseta.svelte';
  let { etapas } = $props();
  let i = $state(0);
  const e = $derived(etapas[i]), rotulo = $derived(`Dibujo de la planta en la etapa de ${e.nombre.toLowerCase()}`);
</script>
<div class="wid etapas"><h3>¿En qué etapa está tu planta?</h3>
  <Grupo class="seg" etiqueta="Etapa" opciones={etapas.map((x, k) => [k, x.nombre])} bind:value={i} />
  <div class={['guia', !e.guia && e.roseta === undefined && 'sola']}>{#if e.guia}<Guia {...e.guia} etiqueta={rotulo} />{:else if e.roseta !== undefined}<Roseta size={e.roseta} etiqueta={rotulo} />{/if}
    <div aria-live="polite"><h4>{e.nombre}</h4><p class="mut">{e.cuando}</p>
      <dl><dt>EC</dt><dd>{e.ec}</dd><dt>Agua</dt><dd>{e.agua}</dd><dt>Temperatura</dt><dd>{e.temperatura}</dd></dl>
      <ul>{#each e.tareas as t (t)}<li>{t}</li>{/each}</ul></div></div>
</div>
