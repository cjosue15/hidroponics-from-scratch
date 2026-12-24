<script>
  // Lo cosechado en la mesa o en la nevera, con el aspecto que tendría al tercer día. o: ajustes de poscosecha.js
  import D from '../dibujo.js';
  import { COSECHA, LUGARES, aspecto, durar } from '../poscosecha.js';
  let { o, etiqueta } = $props();
  const uid = $props.id();
  const PISO = 232;
  const frio = $derived(LUGARES[o.lugar].t < 10), estado = $derived(aspecto(durar(o).dias));
  const alza = $derived((o.raiz ? 20 : 0) + [14, 24, 34][estado]);           // la hoja caída baja más: se levanta la base
  const color = $derived(estado === 1 ? { ...D.look(['dry'], 1), old: '#7f9c58', young: '#b9c985', vein: '#5d7a45' } : D.look([], estado === 2 ? .4 : 1));
  const lechuga = $derived(D.plant('lechuga', 150, PISO - alza, .76, color, 112));
  const CHERRYS = [[104, 0], [132, 0], [160, 0], [188, 0], [118, -25], [146, -25], [174, -25], [132, -50], [160, -50]];
  const rojo = $derived(['#d9402c', '#c23a2a', '#94372a'][estado]), verde = $derived(['#2c7040', '#64803a', '#a59a3c'][estado]);
  const GOTAS = [[98, 168], [124, 196], [152, 150], [178, 188], [204, 166], [138, 212], [192, 214]];
</script>
<svg viewBox="0 0 320 300" role="img" aria-label={etiqueta}>
  <defs><clipPath id="{uid}-n"><rect x="24" y="52" width="272" height="196" rx="8"/></clipPath></defs>
  <rect width="320" height="300" fill="var(--air)"/>
  {#if frio}<rect x="16" y="44" width="288" height="212" rx="14" fill="var(--card)" stroke="var(--pipe)" stroke-width="5"/>
    <g clip-path="url(#{uid}-n)"><rect x="24" y="52" width="272" height="196" fill="var(--w1)" opacity={o.lugar === 'nevera' ? .42 : .16}/><path d="M24 90H296" stroke="var(--glass)" stroke-width="4"/><path d="M24 {PISO + 3}H296" stroke="var(--glass)" stroke-width="6"/></g>
    {#if o.lugar === 'nevera'}<path d="M270 60v22M260.500 65.500l19 11M279.500 65.500l-19 11" stroke="var(--water)" stroke-width="2.500" stroke-linecap="round"/>{/if}
  {:else}<path d="M0 {PISO + 6}H320" stroke="var(--pot)" stroke-width="12"/><path d="M36 {PISO + 12}V300M284 {PISO + 12}V300" stroke="var(--pot)" stroke-width="10"/>
    {#if o.lugar === 'verano'}<circle cx="276" cy="50" r="20" fill="#f2c230"/>{:else}<path d="M246 66a14 14 0 0 1 4-27a20 20 0 0 1 38-2a15 15 0 0 1 5 29Z" fill="var(--glass)"/>{/if}{/if}
  {#if o.cultivo === 'lechuga'}
    {#if o.raiz}<g fill="none" stroke="#b08a4a" stroke-width="2.200" stroke-linecap="round">{#each [-26, -15, -5, 6, 16, 27] as x (x)}<path d="M150 {PISO - alza - 2}q{x * .3} {alza * .6} {x} {alza - Math.abs(x) * .1}"/>{/each}</g>{/if}{@html lechuga}
    {#if estado === 2}<g fill="#6b4a2a" opacity=".7"><ellipse cx="112" cy={PISO - alza - 20} rx="9" ry="5"/><ellipse cx="182" cy={PISO - alza - 28} rx="8" ry="5"/><ellipse cx="150" cy={PISO - alza - 8} rx="10" ry="5"/></g>{/if}
  {:else if o.cultivo === 'cherry'}
    {#each CHERRYS as [x, y], i (i)}<g transform="translate({x + 4} {PISO - 14 + y})"><circle r="14" fill={rojo}/><path d="M-5-12l5 3 5-3M0-9v-6" stroke="#3f8a4a" stroke-width="2.500" fill="none" stroke-linecap="round"/>{#if estado && i % 3 === 0}<ellipse cx="3" cy="3" rx={3 + estado * 1.5} ry={2 + estado} fill="#5d2018" opacity=".75"/>{/if}</g>{/each}
  {:else}
    {#each [[150, PISO - 16, -2], [146, PISO - 46, 3]] as [x, y, g], i (i)}<g transform="translate({x} {y}) rotate({g})"><rect x="-72" y="-13" width="144" height="26" rx="13" fill={verde}/><path d="M72 0h9" stroke="#5c9a4c" stroke-width="4" stroke-linecap="round"/><path d="M-58-5H58M-58 5H58" stroke="var(--card)" stroke-width="1.500" stroke-dasharray="3 9" opacity=".5"/>{#if estado}{#each [-44, -8, 34] as m, j (m)}<ellipse cx={m} cy={j % 2 ? 4 : -3} rx={4 + estado * 2.5} ry={2 + estado * 1.5} fill="#4c4a22" opacity=".7"/>{/each}{/if}</g>{/each}
  {/if}
  {#if o.envase !== 'suelto'}<path d="M62 {PISO - 2}Q54 160 74 116Q104 98 150 102T228 116Q248 160 238 {PISO - 2}Z" fill="var(--w1)" fill-opacity=".16" stroke="var(--pipe)" stroke-width="2.500"/>
    {#if o.envase === 'agujeros'}<g fill="var(--card)" stroke="var(--pipe)" stroke-width="1.500">{#each [[78, 138], [74, 180], [100, 116], [150, 113], [200, 116], [222, 138], [227, 180]] as [x, y] (x)}<circle cx={x} cy={y} r="4"/>{/each}</g>{:else}<path d="M136 103q14-18 28 0" fill="none" stroke="var(--bad)" stroke-width="5" stroke-linecap="round"/>{/if}{/if}
  {#if o.mojado}<g fill="var(--w2)" stroke="var(--card)" stroke-width="1">{#each GOTAS as [x, y] (x)}<path d="M{x} {y}q8 11 0 15q-8-4 0-15Z"/>{/each}</g>{/if}
  {#if o.vecino}<g transform="translate(268 {PISO - 21})"><circle r="21" fill="#d9402c"/><path d="M-8-18l8 5 8-5M0-13v-9" stroke="#3f8a4a" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M-30-6q-6-5-12 0t-12 0M-30 6q-6-5-12 0t-12 0" fill="none" stroke="var(--bad)" stroke-width="2"/></g>{/if}
  <text x="16" y="28" fill="var(--ink)" font-size="16" font-weight="600">{COSECHA[o.cultivo].nombre}, a {LUGARES[o.lugar].t} °C</text>
  <text x="160" y="288" class="ax" text-anchor="middle" style="font-size:14px">Así estaría al tercer día</text>
</svg>
