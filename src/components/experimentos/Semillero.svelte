<script>
  import { PLANTULAS, DECISIONES, HUECO, contacto } from '../../siembra.js';
  import Casos from '../Casos.svelte';
  import CorteTubo from '../CorteTubo.svelte';
  import Plantula from '../Plantula.svelte';
  import Rango from '../Rango.svelte';
  const CASOS = PLANTULAS.map(p => [p.texto, null, p.correcta, DECISIONES, p.porque]);
  let raiz = $state(10), agua = $state(3);
  const r = $derived(contacto(raiz, agua));
  const cm = v => (v / 10).toFixed(1);
</script>
{#snippet dibujo(i)}<Plantula {...PLANTULAS[i].dibujo} etiqueta="Plántula en su esponja" />{/snippet}
<Casos casos={CASOS} pregunta="¿qué haces con esta plántula?" {dibujo} fallo="Mira tres cosas: hojas verdaderas, raíz y cuello. Prueba otra." />
<h3 class="sub corte">Coloca la raíz en el tubo</h3>
<div class="case"><CorteTubo {raiz} {agua} mal={r.id === 'seca'} etiqueta="Corte del tubo. {r.titulo}" />
  <div><Rango id="s-raiz" label="Raíz bajo la canastilla" min={0} max={100} step={5} unidad="cm" formato={cm} bind:value={raiz} />
    <Rango id="s-agua" label="Agua en el centro del tubo" min={1} max={35} step={1} unidad="cm" formato={cm} bind:value={agua} />
    <p class="veredicto" aria-live="polite"><b>{r.titulo}.</b> {r.texto}</p>
    <p class="mut">Prueba dos momentos: el primer día, con 1 cm de raíz, y dos semanas después, con 8 cm. ¿Sirve el mismo nivel?</p></div></div>
<p class="medidas"><small>Tubo de 7.5 cm por dentro y canastilla de 5 cm: quedan {cm(HUECO)} cm hasta el fondo. Mide los tuyos. Los límites son didácticos.</small></p>
