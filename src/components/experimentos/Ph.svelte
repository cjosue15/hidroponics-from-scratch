<script>
  import S from '../../sim.js';
  import Barra from '../Barra.svelte';
  import Rango from '../Rango.svelte';
  // [inicio, óptimo desde, óptimo hasta, fin]. Curvas ilustrativas para solución sin suelo.
  const C = { 'Nitrógeno': [3, 5, 7.5, 10], 'Potasio': [3, 5, 8, 11], 'Fósforo': [3.5, 5, 6.5, 8.5], 'Calcio': [3.5, 5.5, 7.2, 9.5], 'Magnesio': [3.5, 5.5, 7.5, 10], 'Hierro': [2, 3.5, 6.1, 7.8], 'Manganeso': [2.5, 4.5, 6.2, 8], 'Boro y zinc': [3, 4.8, 6.5, 8.5] };
  let p = $state(7.4);
  const rel = $derived(10 ** Math.abs(7 - p));
</script>
<h3>Mueve el pH y mira qué deja de estar disponible</h3>
<Rango id="w-ph" label="pH de la solución" min={4} max={8.5} step={.1} formato={v => v.toFixed(1)} bind:value={p} />
<div class="cols"><div><p class="big">{p.toFixed(1)}</p><p aria-live="polite">{Math.abs(p - 7) < .05 ? 'Neutro. ' : `${rel < 10 ? rel.toFixed(1) : Math.round(rel)} veces más ${p < 7 ? 'ácido' : 'alcalino'} que el agua neutra. `}{p < 5 ? 'Demasiado ácido: la raíz sufre y entran mal calcio y magnesio.' : p < 5.5 ? 'Un poco bajo. Vigila.' : p <= 6.5 ? 'Zona buena: todo está razonablemente disponible.' : p <= 7 ? 'Empieza a faltar hierro.' : 'Hierro, manganeso y fósforo están en el agua, pero la planta no los alcanza.'}</p></div>
  <div>{#each Object.entries(C) as [n, c] (n)}<Barra nombre={n} v={S.fit(p, c)} />{/each}</div></div>
<small>Curvas aproximadas: la forma es real, los porcentajes son ilustrativos. Con quelatos de hierro como DTPA o EDDHA aguanta pH más altos.</small>
