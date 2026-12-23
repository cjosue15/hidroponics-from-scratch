<script>
  import { BASE, CASOS, DECISIONES, ESTACIONES, VENTILADORES, VIENTOS, leer, madrugada, mediodia } from '../../clima.js';
  import Casos from '../Casos.svelte';
  import Dibujo from '../Invernadero.svelte';
  import Grupo from '../Grupo.svelte';
  import Rango from '../Rango.svelte';
  const LISTA = CASOS.map(c => [c.texto, null, c.correcta, DECISIONES, c.porque]);
  let o = $state({ ...BASE }), momento = $state('dia');
  const dia = $derived(mediodia(o)), noche = $derived(madrugada(o)), r = $derived(leer(o, momento)), otro = $derived(momento === 'dia' ? 'noche' : 'dia');
  const aire = v => v < .1 ? 'casi ninguna' : `${v.toFixed(1)} por minuto`;
  const datos = $derived(momento === 'dia'
    ? [['Temperatura', `${Math.round(dia.t)} °C dentro, ${dia.fuera} °C fuera`], ['Renovaciones del aire', aire(dia.renueva)], ['Luz para la planta', `DLI de ${Math.round(dia.luz)}`]]
    : [['Humedad', `${Math.round(noche.hr)} % dentro, ${noche.hrFuera} % fuera`], ['Renovaciones del aire', aire(noche.renueva)], ['Agua en las hojas', noche.gotea || noche.moja ? 'sí' : 'no']]);
</script>
{#snippet dibujo(i)}<Dibujo o={CASOS[i].o} momento={CASOS[i].momento} etiqueta="Corte del invernadero del caso" />{/snippet}
<h3>Haz que respire</h3>
<div class="taller"><div class="pic"><Dibujo {o} {momento} etiqueta="Corte de un invernadero con aberturas a los lados y en el techo. {r.titulo}" />
    <Grupo class="seg" etiqueta="Momento" opciones={[['dia', 'Mediodía'], ['noche', 'Madrugada']]} bind:value={momento} /></div>
  <div class="riego"><Grupo class="seg" etiqueta="Estación" opciones={Object.entries(ESTACIONES).map(([k, v]) => [k, v.nombre])} bind:value={o.estacion} /><Grupo class="seg" etiqueta="Viento" opciones={Object.entries(VIENTOS).map(([k, v]) => [k, v[0]])} bind:value={o.viento} />
    <div class="cols"><Rango id="i-lados" label="Lados abiertos" min={0} max={100} step={10} unidad="%" bind:value={o.lados} /><Rango id="i-techo" label="Techo abierto" min={0} max={100} step={10} unidad="%" bind:value={o.techo} />
      <Rango id="i-sombra" label="Malla de sombra" min={0} max={70} step={10} unidad="%" bind:value={o.sombra} /><label class="check" for="i-malla"><input type="checkbox" id="i-malla" bind:checked={o.malla}><span>Malla fina contra insectos</span></label></div>
    <div class="par"><span>Ventilador</span><Grupo class="seg" etiqueta="Ventilador" opciones={Object.entries(VENTILADORES)} bind:value={o.ventilador} /></div>
    <div class="veredicto" aria-live="polite"><p><b>{r.titulo}.</b> {r.texto}</p><p class="mut">{otro === 'noche' ? 'De madrugada' : 'A mediodía'}, con estos mismos ajustes: {leer(o, otro).titulo.toLowerCase()}.</p></div>
    <dl>{#each datos as [t, v] (t)}<dt>{t}</dt><dd>{v}</dd>{/each}</dl></div></div>
<p class="medidas"><small>Invernadero de 2 × 3 m con lechugas, en Lima. Temperaturas de fuera: promedios de febrero y agosto. El sol, el viento y la humedad de madrugada son supuestos, y el cálculo es aproximado: sirve para comparar decisiones, no para diseñar.</small></p>
<div class="sub corte"><Casos casos={LISTA} pregunta="¿qué haces primero?" {dibujo} fallo="Mira tres cosas: por dónde entra el aire, si hay viento y qué marca fuera. Prueba otra." /></div>
