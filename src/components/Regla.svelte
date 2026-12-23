<script>
  // Escala graduada con una marca por lección
  import { onMount } from 'svelte';
  import { aprobada, cargar } from '../progreso.svelte.js';
  let { lecciones, actual } = $props();
  onMount(cargar);
</script>
<div class="ruler" aria-hidden="true">{#each lecciones as l, i (l.id)}<i class={{ ok: aprobada(l), now: i === actual }}></i>{/each}</div>
