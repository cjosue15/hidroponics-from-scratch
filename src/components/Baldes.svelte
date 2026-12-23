<script>
  // Uno o dos baldes con sustrato, en corte, con el drenaje que sale de cada uno.
  // baldes: [{ parte: 0 a 1, ec: número o null, mustia, atascado }]
  let { cultivo = 'cherry', joven = false, baldes, etiqueta } = $props();
  const uid = $props.id();
  const SUELO = 190, FONDO = 292;                    // superficie y base de la perlita
  const PERLAS = Array.from({ length: 64 }, (_, i) => [(i * .618034 % 1) * 98 - 49, SUELO + 5 + i * 1.5, 1.8 + i % 3 * .6]);
  const HOJA = 'M0 0C3-10 11-14 17-11C22-14 30-8 29-2C34 2 29 10 23 8C18 14 6 11 0 0Z';
  const FOLIOLOS = [[9, -5, -35], [10, 5, 35], [18, -5, -35], [19, 5, 35], [28, 0, 0]];
  const nudos = $derived(joven ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]);
  const alto = $derived(joven ? 14 : 22);
  const pct = v => Math.round(v * 100);
</script>
<svg viewBox="0 0 320 380" role="img" aria-label={etiqueta}>
  <defs><clipPath id="{uid}-b"><path d="M-54 172H54L47 {FONDO}H-47Z"/></clipPath></defs>
  <rect width="320" height="380" fill="var(--air)"/>
  <path d="M16 22H304" stroke="var(--pipe)" stroke-width="3"/>
  <path d="M0 162H{baldes.length > 1 ? 262 : 182}" stroke="var(--pipe)" stroke-width="5"/>
  {#each baldes as b, i (i)}{@const x = baldes.length > 1 ? 72 + i * 158 : 150}{@const verde = b.mustia ? '#8f9a4a' : '#3f8a4a'}
    <g transform="translate({x} 0)">
      <path d="M0 22V{SUELO}" stroke="var(--pipe)" stroke-dasharray="3 4"/>
      <path d="M0 {SUELO}V{SUELO - 10 - alto * (nudos.length - 1)}" stroke="#5c9a4c" stroke-width="3.5" stroke-linecap="round"/>
      {#each nudos as n (n)}{@const s = n % 2 ? 1 : -1}{@const t = joven ? .7 : n > 3 ? .75 : 1}
        <g transform="translate(0 {SUELO - 12 - n * alto}) scale({s * t} {t}) rotate({b.mustia ? 48 : -8})">
          <path d="M0 0H26" stroke={verde} stroke-width="1.5"/>{#if cultivo === 'cherry'}{#each FOLIOLOS as [fx, fy, a] (fx)}<ellipse cx={fx} cy={fy} rx="7" ry="4" transform="rotate({a} {fx} {fy})" fill={verde}/>{/each}{:else}<path d={HOJA} transform="translate(5 0)" fill={verde}/>{/if}</g>
        {#if !joven && n > 1 && n < 5}{#if cultivo === 'cherry'}{#each [[-5, 4], [-10, 10], [-4, 13]] as [cx, cy] (cy)}<circle cx={cx * s} cy={SUELO - 12 - n * alto + cy} r="4" fill={n < 4 ? '#d9402c' : '#8fb052'}/>{/each}{:else if n < 4}<rect x={-s * 10 - 3.5} y={SUELO - 12 - n * alto} width="7" height="24" rx="3.5" fill="#24613a"/>{/if}{/if}
      {/each}
      <g clip-path="url(#{uid}-b)"><rect x="-60" y={SUELO} width="120" height="110" fill="var(--tray)"/><rect x="-60" y={FONDO - 15} width="120" height="16" fill="var(--w2)" opacity=".8"/>
        <g fill="var(--pipe)" opacity=".55">{#each PERLAS as [px, py, r], j (j)}<circle cx={px} cy={py} {r}/>{/each}</g>
        <g fill="none" stroke="#b08a4a" stroke-width="1.8" stroke-linecap="round">{#each joven ? [-10, 0, 10] : [-34, -20, -7, 7, 20, 34] as rx (rx)}<path d="M0 {SUELO + 4}q{rx * .3} {joven ? 14 : 30} {rx} {joven ? 30 : 76}"/>{/each}</g></g>
      <path d="M-54 172L-47 {FONDO}H47L54 172" fill="none" stroke="var(--pot)" stroke-width="5" stroke-linejoin="round"/>
      <path d="M32 162V{SUELO - 2}L20 {SUELO + 2}" fill="none" stroke="var(--pipe)" stroke-width="3" stroke-linejoin="round"/>
      {#if b.atascado}<circle cx="20" cy={SUELO + 2} r="4.5" fill="var(--bad)"/>{:else}<circle cx="19" cy={SUELO + 7} r="3" fill="var(--w2)"/>{/if}
      <path d="M46 {FONDO - 15}h16v14" fill="none" stroke="var(--pot)" stroke-width="5"/>
      {#if b.parte > .005}<path d="M62 {FONDO + 2}v24" stroke="var(--w2)" stroke-width="2.5" stroke-dasharray="4 4" class="flow"/>{/if}
      <path d="M44 304V336H80V304" fill="var(--card)"/><rect x="45" y={336 - Math.min(30, b.parte * 75)} width="34" height={Math.min(30, b.parte * 75)} fill="var(--w2)"/><path d="M44 304V336H80V304" fill="none" stroke="var(--pipe)" stroke-width="2.5"/>
      <text x="-54" y="318" fill="var(--ink)" font-size="15" font-weight="600">{pct(b.parte)} %</text><text x="-54" y="335" class="ax">{b.ec === null ? 'sin drenaje' : `sale EC ${b.ec.toFixed(1)}`}</text>
      {#if baldes.length > 1}<text x="0" y="364" class="ax" text-anchor="middle">Balde {i + 1}</text>{/if}
    </g>
  {/each}
</svg>
