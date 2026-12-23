<script>
  import S from '../sim.js';
  let { nombre, valor, unidad = '', v, lo, hi, max, min = 0, ideal = '' } = $props();
  const pc = x => S.clamp((x - min) / (max - min), 0, 1) * 100;
  const fuera = $derived(v < lo ? ', bajo' : v > hi ? ', alto' : '');
</script>
<div class={['mt', { off: fuera, key: ideal }]}><span>{nombre}{fuera}</span><p><b>{valor}</b> <small>{unidad}</small></p><div class="trk esc"><i style:left="{pc(lo)}%" style:width="{pc(hi) - pc(lo)}%"></i><u style:left="{pc(v)}%"></u></div>{#if ideal}<small>{ideal}</small>{/if}</div>
