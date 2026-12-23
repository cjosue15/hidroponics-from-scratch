<script>
  // Botones con uno activo. opciones: [[valor, texto]]
  let { opciones, value = $bindable(), class: clase = 'row', etiqueta } = $props();
</script>
<div class={clase} role={etiqueta && 'group'} aria-label={etiqueta}>{#each opciones as [k, t] (k)}<button type="button" aria-pressed={k === value} onclick={() => value = k}>{t}</button>{/each}</div>
