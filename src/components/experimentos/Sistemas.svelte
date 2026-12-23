<script>
  import D from '../../dibujo.js';
  import { SISTEMAS } from '../../datos.js';
  import Grupo from '../Grupo.svelte';
  let id = $state('kratky');
  const s = $derived(SISTEMAS.find(x => x[0] === id));
</script>
<h3>Compara los seis sistemas</h3>
<Grupo opciones={SISTEMAS.map(x => [x[0], x[1]])} bind:value={id} />
<div class="sys" aria-live="polite">{@html D.system(id)}<div><p>{s[2]}</p><dl><dt>Dificultad</dt><dd>{s[3]}</dd><dt>Si falla la luz</dt><dd>{s[4]}</dd><dt>Va bien con</dt><dd>{s[5]}</dd></dl></div></div>
