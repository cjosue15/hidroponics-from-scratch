<script>
  import { onMount } from 'svelte';
  import { progreso, cargar, guardar } from '../progreso.svelte.js';
  let { id, preguntas } = $props();
  onMount(cargar);
  let marcas = $state(preguntas.map(() => ({})));   // opciones pulsadas en esta visita
  let ultima = $state(preguntas.map(() => null));
  const elegir = (n, j) => {
    marcas[n][j] = true; ultima[n] = j;
    if (j === preguntas[n].correcta) guardar(d => { d.quiz[id + n] = 1; });
  };
</script>

<section class="prose"><h2>Comprueba lo que sabes</h2><div id="quiz">
  {#each preguntas as p, n (n)}
    {@const ok = p.correcta}
    {@const j = ultima[n] ?? (progreso.quiz[id + n] ? ok : null)}
    <fieldset><legend>{p.pregunta}</legend>
      <div class="opt">{#each p.opciones as t, k (k)}<button type="button" class={{ right: k === ok && (marcas[n][k] || progreso.quiz[id + n]), wrong: k !== ok && marcas[n][k] }} onclick={() => elegir(n, k)}>{t}</button>{/each}</div>
      <p class="fb" aria-live="polite">{j === null ? '' : j === ok ? 'Correcto. ' + p.porque : 'No es esa. Prueba otra.'}</p></fieldset>
  {/each}
</div></section>
