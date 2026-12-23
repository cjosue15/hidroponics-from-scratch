<script>
  import S from '../../sim.js';
  import Grupo from '../Grupo.svelte';
  import Lienzo from '../Lienzo.svelte';
  import Rango from '../Rango.svelte';
  const P = 1.1, at = (k, a) => { const w = S.WATERS[k]; return S.solvePH(w.alk + S.BUF * (w.ph - 6) - a, S.carbonOf(w), P); };
  let sel = $state('dura'), a = $state(1);
  const p = $derived(at(sel, a)), agua = $derived(S.WATERS[sel]);
  const pintar = svg => {
    const w = svg.clientWidth || 320, h = 230, L = 30, R = 12, T = 10, B = 40;
    const X = v => L + v / 6 * (w - L - R), Y = v => h - B - (v - 3) / 5 * (h - T - B);
    const path = k => 'M' + Array.from({ length: 61 }, (_, i) => X(i / 10).toFixed(1) + ' ' + Y(Math.max(3, at(k, i / 10))).toFixed(1)).join('L');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `<rect class="ok-band" x="${L}" y="${Y(6.3)}" width="${w - L - R}" height="${Y(5.5) - Y(6.3)}"/>` + [3, 4, 5, 6, 7, 8].map(v => `<path class="gr" d="M${L} ${Y(v)}H${w - R}"/><text class="ax" x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')
      + [0, 2, 4, 6].map(v => `<text class="ax" x="${X(v)}" y="${h - 22}" text-anchor="middle">${v}</text>`).join('') + `<text class="ax" x="${w - R}" y="${h - 4}" text-anchor="end">meq/L de ácido</text>`
      + Object.keys(S.WATERS).map(k => `<path class="ln" d="${path(k)}" style="${k === sel ? 'stroke-width:3.5' : 'stroke:var(--mut);opacity:.4'}"/>`).join('')
      + `<circle cx="${X(a)}" cy="${Y(Math.max(3, p))}" r="7" fill="var(--leaf)" stroke="var(--card)" stroke-width="2"/>`;
  };
</script>
<h3>Mismo ácido, tres aguas</h3>
<Grupo opciones={Object.entries(S.WATERS).map(([k, w]) => [k, w.name])} bind:value={sel} />
<Rango id="w-ac" label="Ácido añadido (meq/L)" min={0} max={6} step={.1} formato={v => v.toFixed(1)} bind:value={a} />
<Lienzo {pintar} style="width:100%;height:230px;display:block" aria-label="Curva de pH según ácido añadido" />
<p aria-live="polite"><b>{agua.name}</b> ({Math.round(agua.alk * 50)} mg/L de CaCO₃): pH {p.toFixed(1)}. En un tanque de 20 L serían {Math.round(a * 20)} mL de ácido 1 N.</p>
<small>Con fertilizante ya disuelto y justo después de mezclar. La franja verde va de pH 5.5 a 6.3.</small>
