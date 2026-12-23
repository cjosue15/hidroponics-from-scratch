<script>
  import { deEtiqueta, ppmDe } from '../../nutricion.js';
  import Numero from '../Numero.svelte';
  import Rango from '../Rango.svelte';
  let e = $state({ N: 15, P: 5, K: 20 }), g = $state(1);
  const real = $derived(deEtiqueta(e)), ppm = $derived(ppmDe(real, g));
  const FILAS = [['N', 'Nitrógeno', 'N'], ['P', 'Fósforo', 'P₂O₅'], ['K', 'Potasio', 'K₂O']];
</script>
<h3>Traduce una etiqueta a ppm</h3>
<div class="cols tres">{#each FILAS as [k, , ox] (k)}<Numero id="t-{k}" label="{ox} %" max={100} bind:value={e[k]} />{/each}</div>
<Rango id="t-g" label="Dosis" min={.1} max={3} step={.1} unidad="g/L" formato={v => v.toFixed(1)} bind:value={g} />
<div class="scroll" aria-live="polite"><table class="stack"><thead><tr><th>Nutriente</th><th>Dice la etiqueta</th><th>Es de verdad</th><th>En el tanque</th></tr></thead><tbody>
  {#each FILAS as [k, nombre, ox] (k)}<tr><td data-l="Nutriente"><b>{nombre}</b></td><td data-l="Etiqueta">{e[k] || 0} % de {ox}</td><td data-l="De verdad">{real[k].toFixed(1)} % de {k}</td><td data-l="En el tanque"><b>{Math.round(ppm[k])} ppm</b></td></tr>{/each}</tbody></table></div>
<small>Prueba 15.5-0-0 (nitrato de calcio), 13-0-44 (nitrato de potasio) y 0-52-34 (fosfato monopotásico).</small>
