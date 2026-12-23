<script>
  import Lupa from './Lupa.svelte';
  import { PROBLEMAS } from '../plagas.js';
</script>
<ul class="probs">{#each PROBLEMAS as p (p.id)}<li><Lupa id={p.id} etiqueta="{p.nombre} visto con lupa" />
  <div><h4>{p.nombre}</h4><small>{p.tipo}</small><p><b>Señal:</b> {p.senal}</p><p><b>Primero:</b> {p.medida}</p><a href={p.fotos}>Fotos reales<span class="vh"> de {p.nombre.toLowerCase()}</span></a></div></li>{/each}</ul>
