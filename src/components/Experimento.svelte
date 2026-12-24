<script>
  import sistemas from './experimentos/Sistemas.svelte';
  import nutrientes from './experimentos/Nutrientes.svelte';
  import ph from './experimentos/Ph.svelte';
  import ec from './experimentos/Ec.svelte';
  import agua from './experimentos/Agua.svelte';
  import etiqueta from './experimentos/Etiqueta.svelte';
  import recetas from './experimentos/Recetas.svelte';
  import bloqueos from './experimentos/Bloqueos.svelte';
  import luz from './experimentos/Luz.svelte';
  import diag from './experimentos/Diagnostico.svelte';
  import plagas from './experimentos/Plagas.svelte';
  import control from './experimentos/Control.svelte';
  import semillero from './experimentos/Semillero.svelte';
  import montaje from './experimentos/Montaje.svelte';
  import circuito from './experimentos/Circuito.svelte';
  import balde from './experimentos/Balde.svelte';
  import invernadero from './experimentos/Invernadero.svelte';
  import poscosecha from './experimentos/Poscosecha.svelte';
  const todos = { sistemas, nutrientes, ph, ec, agua, etiqueta, recetas, bloqueos, luz, diag, plagas, control, semillero, montaje, circuito, balde, invernadero, poscosecha };
  let { nombre } = $props();
  const Uno = $derived(todos[nombre]);
</script>
<div class="wid"><Uno /></div>
