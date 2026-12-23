<script>
  import { PLANTAS, ETAPAS, CLIMAS, LECTURAS, DECISIONES, DEPOSITO, BALDES, regar, leer, distintos } from '../../riego.js';
  import { BALDE } from '../../datos.js';
  import Baldes from '../Baldes.svelte';
  import Casos from '../Casos.svelte';
  import Grupo from '../Grupo.svelte';
  import ListaMateriales from '../ListaMateriales.svelte';
  import Rango from '../Rango.svelte';
  const CASOS = LECTURAS.map(l => [l.texto, null, l.correcta, DECISIONES, l.porque]);
  const lista = o => Object.entries(o).map(([k, v]) => [k, v.nombre ?? (Array.isArray(v) ? v[0] : v)]);
  let cultivo = $state('cherry'), etapa = $state('adulta'), clima = $state('templado'), riegos = $state(4), minutos = $state(5), ec = $state(1.8), gotero = $state('limpio');
  const o = $derived({ cultivo, etapa, clima, riegos, minutos, ec });
  const a = $derived(regar(o)), b = $derived(regar(o, gotero === 'limpio' ? 1 : .3)), r = $derived(leer(o, a));
  const vista = (x, atascado = false) => ({ parte: x.parte, ec: x.ecSale, mustia: !!x.sed, atascado });
  const litros = v => v < 1 ? `${Math.round(v * 1000)} ml` : `${v.toFixed(1)} L`;
  const dias = $derived(DEPOSITO / (BALDES * a.aplicado));
  const datos = $derived([['Entra en cada balde', `${litros(a.aplicado)} al día`], ['Bebe la planta', `${litros(a.bebido)} de los ${litros(a.pide)} que pide`], ['Sale', `${litros(a.sale)} al día`], ['EC que entra y sale', a.ecSale === null ? `${ec.toFixed(1)} y sin muestra` : `${ec.toFixed(1)} y ${a.ecSale.toFixed(1)}`], [`Depósito de ${DEPOSITO} L`, dias >= 14 ? 'más de dos semanas: renuévalo antes' : `dura unos ${dias.toFixed(dias < 3 ? 1 : 0)} días`]]);
</script>
{#snippet dibujo(i)}{@const l = LECTURAS[i]}<Baldes cultivo={l.cultivo} baldes={l.baldes.map(([p, e, mustia]) => ({ parte: p / 100, ec: e, mustia }))} etiqueta="Dos baldes con sustrato y el drenaje de cada uno" />{/snippet}
<h3>Ajusta el riego</h3>
<div class="taller"><div class="pic"><Baldes {cultivo} joven={etapa === 'joven'} baldes={[vista(a), vista(b, gotero !== 'limpio')]} etiqueta="Dos baldes con el mismo riego. {r.titulo}" />
    <Grupo class="seg" etiqueta="Gotero del balde 2" opciones={[['limpio', 'Goteros limpios'], ['atascado', 'Atascar el del balde 2']]} bind:value={gotero} /></div>
  <div class="riego"><Grupo class="seg" etiqueta="Cultivo" opciones={lista(PLANTAS)} bind:value={cultivo} /><Grupo class="seg" etiqueta="Etapa" opciones={lista(ETAPAS)} bind:value={etapa} /><Grupo class="seg" etiqueta="Clima" opciones={lista(CLIMAS)} bind:value={clima} />
    <div class="cols"><Rango id="r-riegos" label="Riegos al día" min={1} max={24} step={1} bind:value={riegos} /><Rango id="r-min" label="Cada riego" min={.5} max={15} step={.5} unidad="min" bind:value={minutos} />
      <div class="wide"><Rango id="r-ec" label="EC del depósito" min={.8} max={3.5} step={.1} unidad="mS/cm" formato={v => v.toFixed(1)} bind:value={ec} /></div></div>
    <div class="veredicto" aria-live="polite"><p><b>{r.titulo}.</b> {r.texto}</p>{#if distintos(a, b)}<p><b>El balde 2 drena menos.</b> Recibe el mismo horario y la misma solución: revisa su gotero antes de tocar el riego.</p>{:else if gotero !== 'limpio'}<p><b>Los dos drenan casi nada.</b> Así no se nota el atasco. Mide con una jarra lo que entrega cada gotero.</p>{/if}</div>
    <dl>{#each datos as [t, v] (t)}<dt>{t}</dt><dd>{v}</dd>{/each}</dl></div></div>
<p class="medidas"><small>Meta para {PLANTAS[cultivo].nombre.toLowerCase()}: que salga {PLANTAS[cultivo].meta} de lo que entra; el veredicto acepta del 10 al 20 %. Goteros de 4 L/h. Consumo y sales son aproximaciones didácticas: en casa, manda lo que midas.</small></p>
<div class="sub corte"><Casos casos={CASOS} pregunta="¿qué cambias primero?" {dibujo} fallo="Mira en orden: ¿drenan igual los dos baldes?, ¿cuánto sale?, ¿con qué EC? Prueba otra." /></div>
<h3 class="sub">Lista de materiales</h3>
<ListaMateriales materiales={BALDE} clave="bal" />
