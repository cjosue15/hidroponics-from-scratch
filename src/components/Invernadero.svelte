<script>
  // Corte de un invernadero ventilado. o: ajustes de clima.js. momento: 'dia' o 'noche'
  import D from '../dibujo.js';
  import { mediodia, madrugada } from '../clima.js';
  let { o, momento = 'dia', etiqueta } = $props();
  const IZQ = 92, DER = 308, SUELO = 300, MURO = 150, PIE = 292, CUMBRE = 232;
  const noche = $derived(momento === 'noche');
  const r = $derived(noche ? madrugada(o) : mediodia(o));
  const lado = $derived((PIE - MURO - 6) * o.lados / 100), boca = $derived(34 * o.techo / 100);
  const cruza = $derived(r.q.viento > r.q.calor);                         // con viento entra por un lado y sale por el otro
  const grosor = $derived(Math.min(9, 2 + 5 * Math.sqrt(r.q.total)));
  const medio = $derived(PIE - Math.max(12, Math.min(lado / 2, 64)));
  const calor = $derived(noche ? 0 : Math.min(.5, Math.max(0, r.sube - 1) / 24));
  const planta = $derived([130, 176, 222, 268].map(x => D.plant('lechuga', x, 262, .3, D.look(!noche && r.t > 35 ? ['dry'] : [], 1), 70)).join(''));
  const GOTAS = [[122, 142], [150, 131], [180, 118], [208, 107], [262, 134], [288, 146]];
</script>
{#snippet flecha(d, x, y, giro, color)}<path {d} fill="none" stroke={color} stroke-width={grosor} stroke-dasharray="11 5" class="flow"/><path d="M-3-{grosor + 3}L{grosor + 9} 0L-3 {grosor + 3}Z" transform="translate({x} {y}) rotate({giro})" fill={color}/>{/snippet}
<svg viewBox="0 0 400 340" role="img" aria-label={etiqueta}>
  <rect width="400" height="340" fill="var(--air)"/>
  {#if noche}{#if o.estacion === 'verano'}<path d="M352 26a20 20 0 1 0 16 32a17 17 0 1 1-16-32Z" fill="var(--pipe)"/>{/if}{:else}<circle cx="350" cy="44" r={o.estacion === 'verano' ? 20 : 14} fill="#f2c230" opacity={o.estacion === 'verano' ? 1 : .55}/>{/if}
  {#if o.estacion === 'invierno'}<path d="M318 66a13 13 0 0 1 4-25a18 18 0 0 1 34-2a14 14 0 0 1 6 27Z" fill="var(--glass)"/>{/if}
  <path d="M{IZQ} {SUELO}V{MURO}L{CUMBRE} 88L{CUMBRE} {92 + boca}L{DER} {MURO}V{SUELO}Z" fill="var(--card)"/><path d="M{IZQ} {SUELO}V{MURO}L{CUMBRE} 88L{CUMBRE} {92 + boca}L{DER} {MURO}V{SUELO}Z" fill="#d9402c" opacity={calor}/>
  <path d="M0 {SUELO + 2}H400" stroke="var(--pipe)" stroke-width="4"/>
  <path d="M108 264H292" stroke="var(--pot)" stroke-width="8" stroke-linecap="round"/><path d="M122 268V{SUELO}M278 268V{SUELO}" stroke="var(--pot)" stroke-width="4"/>{@html planta}
  <!-- plástico, y malla donde está abierto -->
  <g fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M{IZQ} {PIE - lado}V{MURO}L{CUMBRE + 18} 80"/><path d="M{DER} {PIE - lado}V{MURO}L{CUMBRE + 2} {94 + boca}"/><path d="M{IZQ} {PIE}V{SUELO}M{DER} {PIE}V{SUELO}"/></g>
  {#if o.malla}<g stroke="var(--mut)" stroke-width="3" stroke-dasharray="2 3">{#if lado}<path d="M{IZQ} {PIE - lado}V{PIE}M{DER} {PIE - lado}V{PIE}"/>{/if}{#if boca}<path d="M{CUMBRE + 2} 90V{92 + boca}"/>{/if}</g>{/if}
  {#if o.sombra}<path d="M{IZQ - 8} {MURO - 14}L{CUMBRE + 14} 66M{CUMBRE + 26} 88L{DER + 8} {MURO - 14}" stroke="var(--pot)" stroke-width={2 + o.sombra / 14} stroke-dasharray="7 3"/>{/if}
  {#if r.q.total > .02}
    {#if lado > 3}{@render flecha(`M14 ${medio}H${IZQ + 14}`, IZQ + 18, medio, 0, 'var(--water)')}
      {#if cruza}{@render flecha(`M${DER - 14} ${medio}H${DER + 58}`, DER + 62, medio, 0, noche ? 'var(--water)' : 'var(--bad)')}{:else}{@render flecha(`M386 ${medio}H${DER - 14}`, DER - 18, medio, 180, 'var(--water)')}{/if}{/if}
    {#if boca > 3 && lado > 3}{@render flecha(`M${CUMBRE - 34} ${134 + boca / 2}Q${CUMBRE - 10} ${104 + boca / 2} ${CUMBRE + 30} ${88 + boca / 2}`, CUMBRE + 34, 87 + boca / 2, -20, noche ? 'var(--water)' : 'var(--bad)')}{/if}
  {/if}
  {#if o.ventilador !== 'no'}<g transform="translate({o.ventilador === 'saca' ? DER : 200} 176)"><circle r="17" fill="var(--card)" stroke="var(--leaf)" stroke-width="3"/>{#each [0, 120, 240] as g (g)}<ellipse cy="-8" rx="4.5" ry="7" transform="rotate({g})" fill="var(--leaf)"/>{/each}{#if o.ventilador === 'saca'}<path d="M26 0h22m-7-6l8 6-8 6" fill="none" stroke="var(--leaf)" stroke-width="3"/>{:else}<path d="M-26 16q-34 6-40 34m-7-9l6 11 9-8M26 16q34 6 40 34m7-9l-6 11-9-8" fill="none" stroke="var(--leaf)" stroke-width="3"/>{/if}</g>{/if}
  {#if noche && r.gotea}<g fill="var(--w2)">{#each GOTAS as [x, y] (x)}<path d="M{x} {y}q7 10 0 14q-7-4 0-14Z"/><path d="M{x} {y + 34}q5 8 0 11q-5-3 0-11Z"/>{/each}</g>{/if}
  {#if noche && r.moja}<g fill="var(--w2)" stroke="var(--card)" stroke-width="1">{#each [130, 176, 222, 268] as x (x)}<circle cx={x - 11} cy="243" r="3.5"/><circle cx={x + 9} cy="238" r="3.5"/><circle cx={x + 1} cy="250" r="3"/>{/each}</g>{/if}
  <g fill="var(--ink)" font-size="17" font-weight="600"><text x="14" y="30">{noche ? `Fuera ${r.hrFuera} %` : `Fuera ${r.fuera} °C`}</text><text x="14" y="54" fill={!noche && r.t > 32 || noche && (r.gotea || r.moja) ? 'var(--bad)' : 'var(--leaf)'}>{noche ? `Dentro ${Math.round(r.hr)} %` : `Dentro ${Math.round(r.t)} °C`}</text></g>
  <text x="14" y="328" class="ax" style="font-size:14px">{noche ? 'Humedad de madrugada' : 'Temperatura a mediodía'}</text>
</svg>
