<script>
  import { onMount } from 'svelte';
  import { progreso, cargar, guardar } from '../progreso.svelte.js';
  let { materiales, clave } = $props();   // clave: 'mat', 'cir' o 'bal' en el progreso guardado
  onMount(cargar);
</script>
<div class="checks">{#each materiales as [a, b], i (i)}<label class="check" for="{clave}-{i}"><input type="checkbox" id="{clave}-{i}" checked={!!progreso[clave][i]} onchange={e => { const v = e.currentTarget.checked; guardar(d => { d[clave][i] = v; }); }}><span><strong>{a}</strong><br><small>{b}</small></span></label>{/each}</div>
