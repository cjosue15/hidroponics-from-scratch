<script>
  import Casos from './Casos.svelte';
  let { casos } = $props();
</script>
<div class="wid practica"><Casos casos={casos.map(c => [c.texto, null, c.correcta, c.opciones, c.porque])} fallo="No encaja con lo que ves. Vuelve a leer las mediciones y prueba otra." /></div>
