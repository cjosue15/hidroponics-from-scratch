<script>
  import { LISTA } from '../../datos.js';
  import ListaMateriales from '../ListaMateriales.svelte';
  let litros = $state(20), objetivo = $state(1.4), agua = $state(.2), abono = $state(.4);
  const ml = $derived(Math.round(abono > 0 ? Math.max(0, ((objetivo || 0) - (agua || 0)) / abono * (litros || 0)) : 0));
</script>
<h3>Lista de materiales</h3>
<ListaMateriales materiales={LISTA} clave="mat" />
<h3 class="sub">¿Cuánto fertilizante pongo?</h3>
<div class="cols">
  <label for="w-vo">Litros del tanque<input type="number" id="w-vo" min="1" max="1000" bind:value={litros}></label><label for="w-ob">EC objetivo<input type="number" id="w-ob" min="0.2" max="5" step="0.1" bind:value={objetivo}></label>
  <label for="w-ag">EC de tu agua<input type="number" id="w-ag" min="0" max="3" step="0.1" bind:value={agua}></label><label for="w-et">EC que sube tu abono con 1 mL/L de A y 1 mL/L de B<input type="number" id="w-et" min="0.05" max="3" step="0.05" bind:value={abono}></label></div>
<p aria-live="polite" style="margin-top:14px">Unos <b>{ml} mL de A y {ml} mL de B</b>. Pon tres cuartas partes, mezcla, mide y completa. Para saber lo que sube tu abono, prueba con 1 L de agua y 1 mL de cada parte.</p>
