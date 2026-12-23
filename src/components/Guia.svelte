<script>
  // Planta trepadora en maceta, con hilo hasta el alambre. Unos 120 px por metro.
  let { especie = 'pepino', nudos = 0, flores = false, frutos = false, etiqueta } = $props();
  const BASE = 306, PASO = 21, LIMPIO = 3;   // los primeros nudos van sin brotes ni frutos
  const punto = i => ({ x: 160 + (i % 2 ? 5 : -5), y: BASE - 14 - i * PASO, s: i % 2 ? 1 : -1 });
  const puntos = $derived(Array.from({ length: nudos }, (_, i) => ({ i, ...punto(i) })));
  const tallo = $derived(puntos.length ? `M160 ${BASE}` + puntos.map(p => `L${p.x} ${p.y}`).join('') : '');
  const tomate = $derived(especie === 'tomate');
  // Hoja de tomate: varios foliolos a los lados del nervio
  const FOLIOLOS = [[12, -6, -35], [14, 6, 35], [24, -7, -35], [26, 7, 35], [38, 0, 0]];
  const HOJA = 'M0 0C4-14 16-20 24-15C32-20 44-12 42-3C50 3 42 14 33 12C26 20 8 16 0 0Z';
</script>
<svg viewBox="0 0 320 360" role="img" aria-label={etiqueta}>
  <rect width="320" height="360" fill="var(--air)"/>
  <path d="M24 34H296" stroke="var(--pipe)" stroke-width="3"/><path d="M160 34V{BASE}" stroke="var(--pipe)" stroke-dasharray="3 4"/>
  <path d="M116 {BASE}h88l-9 40h-70z" fill="var(--pot)"/>
  {#if !nudos}<ellipse cx="160" cy={BASE + 12} rx="9" ry="4" fill="#e8d9a8"/>{/if}
  <path d={tallo} fill="none" stroke="#5c9a4c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  {#each puntos as p (p.i)}{@const alto = p.i >= LIMPIO}{@const t = nudos < 4 ? .6 : p.i > nudos - 3 ? .7 : 1}
    {#if !(nudos > 9 && p.i < 2)}<g transform="translate({p.x} {p.y}) scale({p.s * t} {t})">{#if tomate}{#each FOLIOLOS as [x, y, a] (x)}<ellipse cx={x} cy={y} rx="9" ry="5" transform="rotate({a} {x} {y})" fill={p.i % 3 ? '#3f8a4a' : '#4f9b56'}/>{/each}{:else}<path d={HOJA} transform="translate(10 -2)" fill={p.i % 3 ? '#3f8a4a' : '#4f9b56'}/>{/if}<path d="M0 0L36-2" stroke="#2f6d3a" stroke-width="1.5"/></g>{/if}
    {#if tomate && alto && p.i % 3 === 0 && (flores || frutos)}{@const fruta = frutos && p.i < 9}<g transform="translate({p.x - p.s * 6} {p.y + 8})"><path d="M{p.s * 6} -8Q{-p.s * 16} -8 {-p.s * 18} 22" fill="none" stroke="#5c9a4c" stroke-width="2"/>{#each [[-8, -4], [-20, 0], [-11, 8], [-23, 12], [-14, 20], [-22, 25]] as [x, y] (y)}<circle cx={p.s * x} cy={y} r={fruta ? 6 : 3.5} fill={!fruta ? '#f2c230' : p.i < 6 ? '#d9402c' : y < 8 ? '#e58a2e' : '#8fb052'}/>{/each}</g>{/if}
    {#if !tomate && flores && alto}<g transform="translate({p.x - p.s * 16} {p.y + 2})"><path d="M{p.s * 16} -2L0 0" stroke="#5c9a4c" stroke-width="2"/>{#if p.i % 2 && !frutos}<rect x="-3" y="0" width="6" height="13" rx="3" fill="#3b7d3f"/>{/if}<circle cy={p.i % 2 && !frutos ? 15 : 0} r="6" fill="#f2c230"/></g>{/if}
    {#if !tomate && frutos && alto && p.i % 2}<g transform="translate({p.x - p.s * 26} {p.y + 2})"><path d="M{p.s * 26} -2L0 2" stroke="#5c9a4c" stroke-width="2"/><rect x="-5.5" width="11" height={p.i < 8 ? 40 : 24} rx="5.5" fill="#24613a"/></g>{/if}
  {/each}
  {#if nudos > 5 && !tomate}<g><path d="M44 {BASE - 2}h-8V{BASE - 72}h8" fill="none" stroke="var(--mut)"/><text class="ax" x="52" y={BASE - 40}>Zona</text><text class="ax" x="52" y={BASE - 25}>limpia</text></g>{/if}
</svg>
