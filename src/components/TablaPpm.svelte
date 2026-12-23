<script>
  // Cuánto aporta la mezcla frente a la receta. La marca vertical es el objetivo.
  import { NUTRIENTES, estado } from '../nutricion.js';
  let { ppm, meta } = $props();
  const NOMBRES = { N: 'Nitrógeno', P: 'Fósforo', K: 'Potasio', Ca: 'Calcio', Mg: 'Magnesio' };
  const TEXTO = { poco: 'bajo', bien: 'bien', mucho: 'alto' };
</script>
<div class="ppm">{#each NUTRIENTES as n (n)}{@const e = estado(ppm[n], meta[n])}<div class="bar"><span>{NOMBRES[n]}</span><div class="trk"><i class={{ lo: e !== 'bien' }} style:width="{Math.min(100, ppm[n] / meta[n] * 60)}%"></i><u style:left="60%"></u></div><span>{Math.round(ppm[n])} de {Math.round(meta[n])}, {TEXTO[e]}</span></div>{/each}</div>
