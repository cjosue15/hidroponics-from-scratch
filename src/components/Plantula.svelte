<script>
  // Plántula en su esponja, vista de lado
  let { hojas = 0, tallo = 14, raiz = 0, estado = '', etiqueta } = $props();
  const Y = 112;
  const palida = $derived(estado === 'estirada' || estado === 'podrida');
  const verde = $derived(palida ? '#b9cf7c' : '#5cab54'), claro = $derived(palida ? '#cfdc98' : '#7cc95a');
  const caida = $derived(estado === 'podrida' ? 62 : estado === 'estirada' ? 34 : 0);
  const HOJAS = [[-46, 40], [44, 42], [-8, 46]];
</script>
<svg viewBox="20 22 200 200" role="img" aria-label={etiqueta}>
  <rect width="240" height="240" fill="var(--air)"/>
  {#if raiz}{#each [['#8b7040', 4.4], ['#fff3d0', 2.6]] as [color, ancho] (color)}<g fill="none" stroke={color} stroke-width={ancho} stroke-linecap="round">{#each [-15, -8, 0, 8, 15] as x, i (x)}<path d="M{120 + x} {Y + 40}q{x / 2} {raiz * .5} {i % 2 ? 4 : -4} {6 + raiz * (1 - (i % 3) * .14)}"/>{/each}</g>{/each}{/if}
  <rect x="96" y={Y} width="48" height="46" rx="4" fill="#d9b56a"/><g fill="#b8924a">{#each [[106, 124], [118, 138], [131, 121], [137, 146], [109, 149], [125, 152]] as [x, y] (x)}<circle cx={x} cy={y} r="2"/>{/each}</g>
  {#if estado === 'algas'}<path d="M96 {Y + 9}V{Y + 3}q0-4 4-4h40q4 0 4 4v7q-6 5-12 0t-12 1-12 0-12-1Z" fill="#4c8a3a"/>{/if}
  <g transform="rotate({caida} 120 {Y})"><path d="M120 {Y + 4}V{Y - tallo}" stroke={verde} stroke-width={palida ? 2.4 : 4} stroke-linecap="round"/>
    {#if estado === 'podrida'}<path d="M120 {Y + 4}V{Y - 9}" stroke="#7a4c28" stroke-width="2.4"/>{/if}
    <g transform="translate(120 {Y - tallo})"><ellipse cx="-10" cy="-2" rx="10" ry="5" fill={claro}/><ellipse cx="10" cy="-2" rx="10" ry="5" fill={claro}/>
      {#each HOJAS.slice(0, hojas) as [a, l] (a)}<g transform="rotate({a})"><path d="M0 0C{l * .42} {-l * .3} {l * .4} {-l} 0 {-l}C{-l * .4} {-l} {-l * .42} {-l * .3} 0 0Z" fill={verde}/><path d="M0 0V{-l * .8}" stroke={claro} stroke-width="2"/></g>{/each}</g></g>
</svg>
