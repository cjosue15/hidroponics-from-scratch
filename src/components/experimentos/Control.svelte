<script>
  import S from '../../sim.js';
  import D from '../../dibujo.js';
  import Lienzo from '../Lienzo.svelte';
  import Rango from '../Rango.svelte';
  let dosis = $state(14), banda = $state(.05), cada = $state(1);
  const r = $derived.by(() => {
    const s = S.create({ ec: 1.4, mass: 70, auto: { on: true, ph: 5.9, ml: dosis, band: banda, every: cada, nut: 4 } });
    let ok = 0; const pts = [[0, S.ph(s)]];
    for (let h = 1; h <= 120; h++) { S.step(s); const p = S.ph(s); pts.push([h, p]); if (p >= 5.5 && p <= 6.3) ok++; }
    return { ok, pts, acido: s.used.acid, base: s.used.base };
  });
  const pintar = svg => D.line(svg, r.pts, { band: [5.5, 6.3], lo: 4.5, hi: 7, xf: h => 'día ' + (h / 24).toFixed(h % 24 ? 1 : 0), label: 'pH ' });
</script>
<h3>Ajusta un dosificador de pH</h3>
<div class="cols"><Rango id="w-do" label="Dosis (mL)" min={1} max={20} step={1} bind:value={dosis} /><Rango id="w-ba" label="Banda muerta (± pH)" min={.05} max={.6} step={.05} bind:value={banda} /><Rango id="w-in" label="Medir cada (horas)" min={1} max={12} step={1} bind:value={cada} />
  <p aria-live="polite" style="align-self:center;margin:0"><b>{Math.round(r.ok / 1.2)} % del tiempo en rango</b><br>{r.acido} mL de ácido y {r.base} mL de base. {r.base > 10 ? 'Está oscilando: gasta ácido y base para anularse.' : r.ok > 100 ? 'Estable y con poco gasto.' : 'Tarda demasiado en llegar.'}</p></div>
<Lienzo {pintar} style="width:100%;height:210px;display:block" aria-label="pH simulado durante cinco días" />
<small>Cinco días simulados: 20 L de agua blanda, objetivo pH 5.9. La franja va de 5.5 a 6.3.</small>
