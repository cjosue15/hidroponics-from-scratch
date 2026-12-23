<script>
  // Lo que verías con una lupa. id: el de cada problema en plagas.js
  let { id, etiqueta } = $props();
  const NERVIOS = 'M-10 128Q90 104 210 60M42 118L70 214M42 118L20 10M98 102L128 204M98 102L82-6M150 83L188 176M150 83L140-6';
  const enves = $derived(['pulgon', 'mosca', 'arana', 'mildiu'].includes(id));
  const PULGONES = [[62, 82, 20, 1], [92, 64, -30, .8], [84, 118, 70, 1.1], [120, 92, 10, 1], [124, 134, -20, .75], [58, 146, 40, .8], [152, 116, 60, .85]];
  const MOSCAS = [[70, 70, 20], [122, 60, -25], [100, 122, 60], [152, 118, 5], [52, 134, -40]];
  const ESCAMAS = [[84, 92], [96, 84], [136, 92], [72, 156], [128, 152], [146, 160], [168, 82], [40, 92]];
  const ACAROS = [[70, 84], [98, 66], [112, 122], [146, 100], [62, 142], [136, 150]];
  const PUNTOS = Array.from({ length: 46 }, (_, i) => [(i * 67) % 196 + 2, (i * 41 + i * i) % 196 + 2]);
  const HECES = [[66, 74], [80, 88], [74, 100], [94, 80], [118, 126], [132, 136], [126, 148], [146, 130]];
  const MANCHAS = [[[48, 116], [94, 102], [106, 138], [58, 154]], [[103, 100], [148, 84], [164, 122], [118, 140]], [[36, 62], [88, 46], [94, 96], [46, 110]]];
  // Pelillos repartidos por dentro de una mancha de cuatro esquinas
  const pelusa = ([a, b, c, d]) => Array.from({ length: 63 }, (_, i) => {
    const u = .1 + (i % 9) * .1 + (i * 7 % 5) * .012, v = .16 + Math.floor(i / 9) * .115 + (i * 5 % 7) * .01;
    const en = k => (a[k] * (1 - u) + b[k] * u) * (1 - v) + (d[k] * (1 - u) + c[k] * u) * v;
    return `M${en(0).toFixed(1)} ${en(1).toFixed(1)}l${(i * 3 % 7) - 3} ${-3 - i % 3}`;
  }).join('');
  const POLVO = [[62, 70, 26], [126, 56, 18], [104, 122, 30], [160, 116, 17], [54, 148, 19], [146, 166, 15]];
</script>
<svg class="lupa" viewBox="0 0 200 200" role="img" aria-label={etiqueta}>
  {#if id === 'raiz'}
    <rect width="200" height="200" fill="#8ccbd9"/>
    <g fill="none" stroke="#fdf8e8" stroke-width="5" stroke-linecap="round"><path d="M40-6C46 50 26 90 38 206M66-6C58 60 74 110 60 206M38 90q-18 24-24 50M64 100q16 20 18 48"/></g>
    <g fill="none" stroke="#7a4c28" stroke-linecap="round"><path stroke-width="8" d="M118-6C124 40 106 80 120 128M150-6C142 50 164 80 150 150"/><path stroke-width="5" d="M118 70q-14 16-16 44M152 80q18 18 20 48"/></g>
    <g fill="#5d3719"><ellipse cx="121" cy="146" rx="6" ry="8"/><ellipse cx="112" cy="168" rx="4" ry="6"/><ellipse cx="152" cy="170" rx="6" ry="9"/><ellipse cx="172" cy="146" rx="4" ry="5"/><ellipse cx="102" cy="130" rx="3.5" ry="5"/></g>
  {:else if id === 'mosquito'}
    <rect width="200" height="200" fill="#e6ebea"/><path d="M0 104q24-10 48-2t52-2 50 2 50-4v110H0Z" fill="#6b4a31"/>
    <g fill="#8a6545">{#each PUNTOS.filter(p => p[1] > 116) as [x, y] (x + '-' + y)}<circle cx={x} cy={y} r="4"/>{/each}</g>
    <path d="M12 101q12-9 24-2M140 100q14-9 28-1" fill="none" stroke="#5f9b4a" stroke-width="6" stroke-linecap="round"/>
    {#each [[70, 82, -14, 1.2], [132, 60, 18, 1]] as [x, y, a, z] (x)}<g transform="translate({x} {y}) rotate({a}) scale({z})"><g fill="none" stroke="#24211f" stroke-width="1.6"><path d="M-6 4l-10 14M0 4l-2 16M6 4l10 14M-14-3q-10-6-14-14M-14-3q-12-2-18-8"/></g><ellipse cx="8" cy="-7" rx="18" ry="6" transform="rotate(-14 8 -7)" fill="#b9c2c4" opacity=".85"/><ellipse rx="15" ry="4.5" fill="#2f2a27"/><circle cx="-15" r="4.5" fill="#24211f"/></g>{/each}
    {#each [[60, 146], [126, 164]] as [x, y] (x)}<path d="M{x} {y}q10-10 20 0t20 0" fill="none" stroke="#f4f1e6" stroke-width="6" stroke-linecap="round"/><circle cx={x} cy={y} r="4" fill="#1d1a18"/>{/each}
  {:else}
    <rect width="200" height="200" fill={enves ? '#93c07c' : '#4f9b56'}/>
    {#if id === 'arana'}<g fill="#d9e3a4">{#each PUNTOS as [x, y] (x + '-' + y)}<circle cx={x} cy={y} r="2.6"/>{/each}</g>{/if}
    {#if id === 'mildiu'}{#each MANCHAS as m, i (i)}<path d="M{m.join('L')}Z" fill="#c9bd4e"/><path d={pelusa(m)} fill="none" stroke="#6b5f78" stroke-width="2" stroke-linecap="round" opacity=".8"/>{/each}{/if}
    <path d={NERVIOS} fill="none" stroke={enves ? '#c6dfaf' : '#8cc487'} stroke-width="4" stroke-linecap="round"/>
    {#if id === 'pulgon'}
      <g fill="#f6f3e6" opacity=".9"><ellipse cx="104" cy="146" rx="8" ry="4" transform="rotate(30 104 146)"/><ellipse cx="40" cy="104" rx="8" ry="4" transform="rotate(-20 40 104)"/><ellipse cx="150" cy="66" rx="7" ry="3.5"/></g>
      {#each PULGONES as [x, y, a, z] (x)}<g transform="translate({x} {y}) rotate({a}) scale({z})"><path d="M-6-8l-7-9M2-9l1-11M-6 8l-7 9M2 9l1 11M9-7l7-8M9 7l7 8M-14-3l-14-6M-14 3l-14 6" stroke="#35591f" stroke-width="1.8" fill="none"/><ellipse rx="16" ry="10.5" fill="#6f9f32" stroke="#35591f" stroke-width="1.2"/><circle cx="-14" r="5" fill="#5b8628"/><circle cx="-16" cy="-3" r="1.3"/><circle cx="-16" cy="3" r="1.3"/></g>{/each}
    {:else if id === 'mosca'}
      <g fill="#eef0c8" stroke="#a9b06a">{#each ESCAMAS as [x, y] (x)}<ellipse cx={x} cy={y} rx="5" ry="3.6"/>{/each}</g>
      {#each MOSCAS as [x, y, a] (x)}<g transform="translate({x} {y}) rotate({a})"><ellipse rx="4" ry="12" fill="#e6cf6a"/><path d="M0-8C14-6 18 12 10 20C4 18 0 6 0-8ZM0-8C-14-6-18 12-10 20C-4 18 0 6 0-8Z" fill="#fdfefe" stroke="#b9c2c4"/><circle cy="-12" r="4.5" fill="#e6cf6a"/><circle cx="-2.6" cy="-13" r="1.5" fill="#7a2c20"/><circle cx="2.6" cy="-13" r="1.5" fill="#7a2c20"/></g>{/each}
    {:else if id === 'arana'}
      <g fill="none" stroke="#fff" stroke-width="1" opacity=".9"><path d="M20 10L150 83M82-6L42 118M42 118L140-6M20 10L98 102M98 102L200 20M150 83L82-6M98 102L188 176M150 83L128 204M42 118L128 204M60 40L104 50M52 74L88 84M112 88L160 128M120 118L170 150"/></g>
      {#each ACAROS as [x, y], i (x)}<g transform="translate({x} {y}) rotate({i * 57})"><path d="M-4-5l-5-7M0-6l0-8M4-5l5-7M-4 5l-5 7M0 6l0 8M4 5l5 7" stroke="#6b2a14" stroke-width="1.4"/><ellipse rx="8" ry="6" fill="#c4512b"/><circle cx="-1" cy="-2.6" r="2" fill="#4a1c0d"/><circle cx="-1" cy="2.6" r="2" fill="#4a1c0d"/></g>{/each}
    {:else if id === 'trips'}
      <g fill="#d5dcd2" opacity=".9"><path d="M50 62q22-12 40 4t14 32q-24 16-42 4T50 62Z"/><path d="M104 116q20-10 40 2t14 34q-22 14-40 2t-14-38Z"/></g>
      <g fill="#171411">{#each HECES as [x, y] (x)}<circle cx={x} cy={y} r="2.4"/>{/each}</g>
      {#each [[110, 72, 24], [70, 134, -38], [158, 104, 70]] as [x, y, a] (x)}<g transform="translate({x} {y}) rotate({a})"><path d="M-12 0q8-8 26-5M-12 0q8 8 26 5" stroke="#8a6a2c" fill="none"/><ellipse rx="17" ry="4" fill="#d6a544" stroke="#8a6a2c"/><circle cx="-16" r="3.6" fill="#b98630"/></g>{/each}
    {:else if id === 'oidio'}
      <g fill="#fbfcfa">{#each POLVO as [x, y, r] (x)}<circle cx={x} cy={y} {r} opacity=".55"/><circle cx={x + 3} cy={y - 2} r={r * .66} opacity=".8"/>{#each [0, 1, 2, 3, 4, 5, 6, 7] as k (k)}<circle cx={x + Math.cos(k * .785 + x) * r * 1.12} cy={y + Math.sin(k * .785 + x) * r * 1.12} r={1.6 + k % 3} opacity=".8"/>{/each}{/each}</g>
    {/if}
  {/if}
</svg>
