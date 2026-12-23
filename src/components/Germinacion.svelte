<script>
  // Corte de la esponja con la semilla en cada fase. Unos 3 px por mm.
  import Grupo from './Grupo.svelte';
  import { SEMILLAS, FASES } from '../siembra.js';
  let cultivo = $state('lechuga'), fase = $state(0);
  const s = $derived(SEMILLAS[cultivo]), f = $derived(FASES[fase]);
  const Y = 128, X = 160;
  const y = $derived(Y + s.hondo * 3 - (s.hondo ? 0 : 3));
  const FORMA = { lechuga: [9, 3, '#4a4038'], cherry: [7, 5.5, '#d8bd85'], pepino: [15, 5.5, '#f0e4c0'] };
  const [rx, ry, color] = $derived(FORMA[cultivo]);
  const largo = $derived([0, 0, 24, 48, 66][fase]);
  const alto = $derived(cultivo === 'lechuga' ? 30 : 46);
  const hoja = $derived({ lechuga: [12, 6], cherry: [20, 5], pepino: [22, 11] }[cultivo]);
</script>
<div class="wid germ"><h3>¿En qué fase está tu semilla?</h3>
  <Grupo class="seg" etiqueta="Cultivo" opciones={Object.entries(SEMILLAS).map(([k, v]) => [k, v.nombre])} bind:value={cultivo} />
  <div class="case"><svg viewBox="0 0 320 250" role="img" aria-label="{s.nombre}: {f.nombre.toLowerCase()}. {f.pasa}">
    <rect width="320" height="250" fill="var(--air)"/>
    <rect x="70" y={Y} width="180" height="104" rx="6" fill={fase ? '#c79d50' : '#dcbd7c'}/>
    <g fill="#a57f3a" opacity=".6">{#each Array(22) as _, i (i)}<circle cx={80 + (i * 61 + i * i * 7) % 160} cy={Y + 10 + (i * 37 + i * i * 5) % 86} r={1.6 + i % 3}/>{/each}</g>
    {#if s.hondo}<path d="M{X} {Y}V{y}" stroke="#8b6a2e" stroke-width="3" stroke-dasharray="2 4"/><path d="M262 {Y}h12M262 {y}h12M268 {Y}V{y}" stroke="var(--mut)" fill="none"/><text x="276" y={(Y + y) / 2 + 5} font-size="13" fill="var(--sec)">{cultivo === 'cherry' ? '1 cm' : '1-2 cm'}</text>{/if}
    {#if largo}{#each [['#8b7040', 5.5], ['#fff3d0', 3.4]] as [c, w] (c)}<path d="M{X} {y}q-7 {largo * .4} 2 {largo * .8}{fase > 3 ? `M${X - 2} ${y + 24}q-14 8-18 22M${X} ${y + 34}q14 6 18 18` : ''}" fill="none" stroke={c} stroke-width={w} stroke-linecap="round"/>{/each}{/if}
    {#if fase === 3}<path d="M{X} {y}V{Y - 14}q0-12 9-12t9 10" fill="none" stroke="#a9cf78" stroke-width="5" stroke-linecap="round"/><ellipse cx={X + 18} cy={Y - 12} rx="5" ry="8" fill="#7cc95a"/>
    {:else if fase === 4}<path d="M{X} {y}V{Y - alto}" stroke="#7fb862" stroke-width="5" stroke-linecap="round"/>{#each [-1, 1] as d (d)}<ellipse cx={X + d * hoja[0] * .9} cy={Y - alto - 3} rx={hoja[0]} ry={hoja[1]} transform="rotate({d * -10} {X} {Y - alto})" fill="#7cc95a" stroke="#4f9b46" stroke-width="1.2"/>{/each}{/if}
    {#if fase < 4}<g transform="translate({X} {y}) rotate({s.hondo ? 20 : 0}) scale({fase ? 1.3 : 1})"><ellipse {rx} {ry} fill={color} stroke="#6d5426"/>{#if fase === 2}<path d="M{rx * .2} {ry}l3-{ry}" stroke="#6d5426" stroke-width="1.5"/>{/if}</g>{/if}
  </svg>
  <div><Grupo etiqueta="Fase" opciones={FASES.map((x, i) => [i, `${i + 1}. ${x.nombre}`])} bind:value={fase} />
    <div class="fase" aria-live="polite"><p class="mut">{f.cuando(s)}</p><p>{f.pasa}</p><p><b>Qué haces:</b> {f.haces(s)}</p></div>
    <p class="mut">Si no asoma nada en {s.limite} días, siembra otra vez.</p></div></div></div>
