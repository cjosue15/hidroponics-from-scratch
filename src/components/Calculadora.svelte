<script>
  import { onMount } from 'svelte';
  import { RECETAS, SALES, NUTRIENTES, objetivo, deEtiqueta, conSales, conAB, sumar, ecDe, estado } from '../nutricion.js';
  import Grupo from './Grupo.svelte';
  import Numero from './Numero.svelte';
  import TablaPpm from './TablaPpm.svelte';
  const CAMPOS = [['N', 'N %'], ['P', 'P₂O₅ %'], ['K', 'K₂O %'], ['Ca', 'Ca'], ['Mg', 'Mg']];
  let cultivo = $state('lechuga'), etapa = $state('hojas'), plantula = $state(false), litros = $state(20), modo = $state('ab');
  let agua = $state({ Ca: 0, Mg: 0, ec: 0 });
  // Etiqueta inventada, solo para que haya algo que calcular
  let a = $state({ N: 3.8, P: 0, K: 2.4, Ca: 3, Mg: 0 }), b = $state({ N: 1.2, P: 2.4, K: 6, Ca: 0, Mg: 0.8 });
  let densidad = $state(1.2), forma = $state('elemento');

  const receta = $derived(RECETAS[cultivo]), meta = $derived(objetivo(cultivo, etapa, plantula)), L = $derived(Math.max(0, litros || 0));
  const elegir = c => { cultivo = c; etapa = Object.keys(RECETAS[c].etapas)[0]; };
  // Las fichas de cultivo enlazan con ?cultivo=
  onMount(() => { const c = new URLSearchParams(location.search).get('cultivo'); if (c && Object.hasOwn(RECETAS, c)) elegir(c); });
  const r = $derived(modo === 'ab' ? conAB(meta, deEtiqueta(a, forma === 'oxido'), deEtiqueta(b, forma === 'oxido'), agua) : conSales(meta, agua));
  const total = $derived(sumar(r.ppm, agua));
  const ec = $derived(ecDe(r.ppm) + Math.max(0, agua.ec || 0));
  const ml = $derived(modo === 'ab' && densidad > 0 ? r.gPorL * L / densidad : 0);
  const NOMBRES = { N: 'nitrógeno', P: 'fósforo', K: 'potasio', Ca: 'calcio', Mg: 'magnesio' };
  const cuales = e => NUTRIENTES.filter(n => estado(total[n], meta[n]) === e).map(n => NOMBRES[n]).join(', ');
  const bajos = $derived(cuales('poco')), altos = $derived(cuales('mucho'));
  const vaso = v => Object.entries(SALES).filter(([id, s]) => s.vaso === v && modo === 'sales' && r.gPorL[id] * L >= .05);
  const gr = x => x < 100 ? +x.toFixed(1) : Math.round(x);
</script>

<h3>Calcula tu mezcla</h3>
<div class="cols">
  <label for="k-cultivo">Cultivo<select id="k-cultivo" bind:value={() => cultivo, elegir}>{#each Object.entries(RECETAS) as [k, x] (k)}<option value={k}>{x.nombre}</option>{/each}</select></label>
  <label for="k-etapa">Etapa<select id="k-etapa" bind:value={etapa}>{#each Object.entries(receta.etapas) as [k, x] (k)}<option value={k}>{x.nombre}</option>{/each}</select></label>
  <Numero id="k-litros" label="Litros de agua en el tanque" min={1} max={5000} bind:value={litros} />
  <label class="check" for="k-pl"><input type="checkbox" id="k-pl" bind:checked={plantula}>Son plántulas: usar la mitad</label>
</div>
<h3 class="sub">Tu fertilizante</h3>
<Grupo class="seg" etiqueta="Tipo de fertilizante" opciones={[['ab', 'Botes A y B'], ['sales', 'Sales por separado']]} bind:value={modo} />
{#if modo === 'ab'}
  <p class="mut nota">Los números de abajo son un ejemplo inventado. Cámbialos por los de tu etiqueta; si un dato no aparece, pon 0.</p>
  {#each [['A', a], ['B', b]] as [n, x] (n)}<fieldset class="etq"><legend>Bote {n}</legend><div>{#each CAMPOS as [k, t] (k)}<Numero id="k-{n}-{k}" label={k === 'Ca' || k === 'Mg' ? (forma === 'oxido' ? k + 'O %' : k + ' %') : t} max={100} bind:value={x[k]} />{/each}</div></fieldset>{/each}
  <div class="cols"><label for="k-forma">El calcio y el magnesio vienen como<select id="k-forma" bind:value={forma}><option value="elemento">Ca y Mg</option><option value="oxido">CaO y MgO</option></select></label>
    <Numero id="k-dens" label="Densidad (kg por litro)" min={.5} max={2} bind:value={densidad} /></div>
  <p class="mut nota">Densidad: divide el peso neto entre el volumen del bote. Se supone la misma cantidad de A que de B.</p>
{:else}<p class="mut nota">Usa sales solubles de grado hidropónico o invernadero. Los micronutrientes no están en esta cuenta: compra una mezcla ya hecha y sigue su etiqueta.</p>{/if}
<details><summary>Descontar lo que trae mi agua</summary><div class="cols tres"><Numero id="k-ca" label="Calcio (mg/L)" bind:value={agua.Ca} /><Numero id="k-mg" label="Magnesio (mg/L)" bind:value={agua.Mg} /><Numero id="k-ec" label="EC (mS/cm)" bind:value={agua.ec} /></div></details>

<div class="res" aria-live="polite">
  <h3>Para {L} L</h3>
  {#if modo === 'ab'}
    {#if ml > 0}<p class="dosis"><b>{gr(ml)} mL de A</b> y <b>{gr(ml)} mL de B</b></p>{:else}<p><b>Falta el nitrógeno o la densidad.</b> La dosis se calcula a partir de ellos.</p>{/if}
  {:else}
    <div class="cols">{#each [['A', 'Vaso A'], ['B', 'Vaso B']] as [v, t] (v)}<div><p class="mut">{t}</p><dl>{#each vaso(v) as [id, s] (id)}<dt>{s.nombre}<br><small>{s.grado}</small></dt><dd><b>{gr(r.gPorL[id] * L)} g</b></dd>{/each}</dl></div>{/each}</div>
  {/if}
  <h3 class="sub">Lo que recibe la planta, en ppm</h3>
  <TablaPpm ppm={total} {meta} />
  <p>EC estimada: <b>{ec.toFixed(1)} mS/cm</b>. Tu medidor manda: úsala solo para detectar un error grande.</p>
  {#if bajos}<p><b>Se queda bajo en {bajos}.</b> {modo === 'ab' ? 'Con un A y B fijo no puedes corregir un solo nutriente sin mover los demás.' : cultivo === 'tomate' ? 'El nitrato de calcio también trae nitrógeno, y aquí manda no pasarse de nitrógeno. El agua del grifo suele aportar parte del calcio: búscalo en el informe de tu agua.' : 'Estas cinco sales no alcanzan esa combinación.'}</p>{/if}
  {#if altos}<p><b>Se pasa en {altos}.</b> {modo === 'ab' ? 'Ese fertilizante no está pensado para este cultivo o etapa.' : 'Lo aporta tu agua.'}</p>{/if}
</div>
<p><small>Receta: {receta.fuente}. Es un punto de partida, no una prescripción: observa la planta.{plantula ? ' La mitad para plántulas es una regla práctica, no parte de esa receta.' : ''}</small></p>
