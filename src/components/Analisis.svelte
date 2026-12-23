<script>
  // Lo que un medidor de EC no ve: cada nutriente por separado, y la reserva que le queda a la planta
  import S from '../sim.js';
  let { datos, vivo = true } = $props();
  let abierto = $state(false);
  const NOMBRES = { N: 'Nitrógeno', P: 'Fósforo', K: 'Potasio', Ca: 'Calcio', Mg: 'Magnesio', Fe: 'Hierro' };
  const ESTADO = { bien: 'Bien', falta: 'Falta en el agua', compite: 'Lo frena el potasio', bloqueado: 'Bloqueado por el pH', sobra: 'De sobra', frena: 'Exceso: frena a otro' };
  const pc = (x, d) => S.clamp(x / (d.max * 1.2), 0, 1) * 100;
</script>
<div><h2>Análisis del agua</h2>
  <p>Tu medidor de EC no distingue nutrientes. En la vida real esto lo da un laboratorio. Mira primero las hojas, apuesta por uno y después compruébalo.</p>
  <button type="button" aria-expanded={abierto} onclick={() => abierto = !abierto}>{abierto ? 'Ocultar el análisis' : 'Ver el análisis'}</button>
  {#if abierto}<ul class="ana">{#each datos as d (d.id)}<li class={{ mal: d.estado !== 'bien' && d.estado !== 'sobra' }}><span>{NOMBRES[d.id]}</span><div class="trk"><i style:left="{pc(d.min, d)}%" style:width="{pc(d.max, d) - pc(d.min, d)}%"></i><u style:left="{pc(d.ppm, d)}%"></u></div><span>{d.id === 'Fe' ? d.ppm.toFixed(1) : Math.round(d.ppm)} ppm</span><span>{ESTADO[d.estado]}{vivo && d.reserva < .8 ? `, reserva ${Math.round(d.reserva * 100)} %` : ''}</span></li>{/each}</ul>
    <small>La franja es el rango adecuado para este cultivo. La reserva es lo que la planta guarda dentro: tarda días en vaciarse y en llenarse.</small>{/if}
</div>
