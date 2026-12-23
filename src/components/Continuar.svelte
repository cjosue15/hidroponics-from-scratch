<script>
  import { onMount } from 'svelte';
  import { aprobada, cargar } from '../progreso.svelte.js';
  import { leccion } from '../rutas.js';
  let { lecciones } = $props();
  onMount(cargar);
  const sig = $derived(lecciones.find(l => !aprobada(l)) || lecciones[0]);
</script>
<a class="btn go" href={leccion(sig.id)}>{sig === lecciones[0] ? 'Empezar el curso' : 'Continuar: ' + sig.titulo}</a>
