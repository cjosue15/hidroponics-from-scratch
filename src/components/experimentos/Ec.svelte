<script>
  import S from '../../sim.js';
  let L = $state(10), sal = $state(14), aviso = $state(''), ppm = $state(1.4);
  const e = $derived(sal / L);
  const texto = $derived(aviso || (e < .8 ? 'Suave: apta para plántulas.' : e <= 1.8 ? 'Buena para lechuga.' : e <= 4 ? 'Alta para lechuga, normal para tomate.' : 'Excesiva: la raíz no puede absorber agua.'));
  const evaporar = () => { if (L > 2) L--; aviso = 'La EC sube, aunque no has añadido sales: solo se fue agua.'; };
  const diluir = () => { if (L < 20) L++; aviso = 'La EC baja, pero hay las mismas sales. Están más repartidas.'; };
  const abonar = () => { sal += 5 * S.NUT_EC; aviso = ''; };
  const reiniciar = () => { L = 10; sal = 14; aviso = ''; };
</script>
<h3>Juega con la concentración</h3>
<div class="cols"><div><p class="big"><span>{e.toFixed(2)}</span></p><p class="mut">mS/cm</p><p aria-live="polite">{texto}</p></div>
  <div><p class="mut">{L} L de agua con {sal.toFixed(0)} unidades de sales</p>
    <div class="row"><button type="button" onclick={evaporar}>Evaporar 1 L</button><button type="button" onclick={diluir}>Añadir 1 L de agua</button><button type="button" onclick={abonar}>Añadir 5 mL de A y B</button><button type="button" onclick={reiniciar}>Reiniciar</button></div></div></div>
<h3 class="sub">Conversor de ppm</h3>
<div class="cols"><label for="w-ppm">EC en mS/cm<input type="number" id="w-ppm" min="0" max="10" step="0.1" bind:value={ppm}></label><dl style="align-self:end"><dt>Escala 500</dt><dd>{Math.round((ppm || 0) * 500)} ppm</dd><dt>Escala 700</dt><dd>{Math.round((ppm || 0) * 700)} ppm</dd></dl></div>
