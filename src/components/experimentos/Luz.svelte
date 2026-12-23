<script>
  import S from '../../sim.js';
  import Rango from '../Rango.svelte';
  let ppfd = $state(250), horas = $state(16), t = $state(22);
  const d = $derived(S.dliOf(ppfd, horas)), o = $derived(S.doSat(t));
</script>
<h3>Calcula la luz diaria</h3>
<div class="cols"><div><Rango id="w-pp" label="PPFD (µmol/m²/s)" min={50} max={800} step={10} bind:value={ppfd} /><Rango id="w-ho" label="Horas al día" min={6} max={20} step={1} bind:value={horas} /></div><div><p class="big">{d.toFixed(1)}</p><p class="mut">mol/m²/día de DLI</p></div></div>
<div>{#each Object.values(S.CROPS) as c (c.name)}{@const [, a, b] = c.dli}<div class="bar"><span>{c.name}</span><div class="trk"><i style:left="{a * 2}%" style:width="{(b - a) * 2}%"></i><u style:left="{Math.min(99, d * 2)}%"></u></div><span>{d < a ? 'poca' : d > b ? 'mucha' : 'bien'}</span></div>{/each}</div>
<h3 class="sub">Oxígeno que cabe en el agua</h3>
<Rango id="w-te" label="Temperatura del agua (°C)" min={10} max={34} step={1} bind:value={t} />
<p aria-live="polite"><b>{o.toFixed(1)} mg/L</b> como máximo. {t < 17 ? 'Mucho oxígeno, pero el frío frena la raíz.' : t <= 23 ? 'Buena zona.' : t <= 26 ? 'Empieza a ser arriesgado.' : 'Riesgo alto de pudrición de raíz.'}</p>
<small>Rangos de DLI: el de lechuga está publicado; los demás son orientativos. Oxígeno a nivel del mar.</small>
