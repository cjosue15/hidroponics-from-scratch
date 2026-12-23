<script>
  // Corte de un tubo de 3 pulgadas con su canastilla. raiz y agua en mm.
  import D from '../dibujo.js';
  import { TUBO, CANASTILLA } from '../siembra.js';
  let { raiz, agua, mal = false, etiqueta } = $props();
  const uid = $props.id();
  const E = 2.2, R = TUBO * E / 2, CX = 160, CY = 232, TOPE = CY - R, FONDO = CY + R, BASE = TOPE + CANASTILLA * E;
  const suelo = x => CY + Math.sqrt(Math.max(0, R * R - (x - CX) ** 2)) - 4;
  // Cada hebra baja hasta el fondo y, si le sobra largo, sigue tumbada hacia un lado
  const hebra = (x, lado, largo) => {
    let y = BASE - 8, d = `M${x} ${y}`;
    for (let q = largo + 8; q > 0; q -= 4) {
      if (y + 4 < suelo(x)) { y += 4; x += lado * .5; } else { x += lado * 4; if (Math.abs(x - CX) > R * .8) break; y = suelo(x); }
      d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };
  const raices = $derived([-26, -16, -7, 4, 14, 25].map((x, i) => hebra(CX + x, x < 0 ? -1 : 1, raiz * E * (1 - (i * 2 % 3) * .1))));
  const planta = $derived(D.plant('lechuga', CX, TOPE - 2, .04 + raiz / 100 * .2, D.look(mal ? ['dry'] : [], 1), 110));
</script>
<svg viewBox="30 84 260 246" role="img" aria-label={etiqueta}>
  <defs><clipPath id="{uid}-t"><circle cx={CX} cy={CY} r={R}/></clipPath></defs>
  <rect width="320" height="336" fill="var(--air)"/>
  <circle cx={CX} cy={CY} r={R + 4} fill="var(--card)" stroke="var(--pipe)" stroke-width="7"/>
  <g clip-path="url(#{uid}-t)"><rect x="0" y={FONDO - agua * E} width="320" height={agua * E} fill="var(--w2)"/></g>
  <rect x={CX - 52} y={TOPE - 9} width="104" height="12" fill="var(--air)"/>
  <g fill="none" stroke={mal ? '#cdb58a' : '#fff3d0'} stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g stroke="#8b7040" stroke-width="4.4">{#each raices as d, i (i)}<path {d}/>{/each}</g><g stroke-width="2.6">{#each raices as d, i (i)}<path {d}/>{/each}</g></g>
  <path d="M{CX} {BASE - 56}V{TOPE - 6}" stroke="#5cab54" stroke-width="5"/><path d="M{CX - 30} {BASE - 58}h60v54h-60z" fill="#d9b56a"/>
  <g fill="none" stroke="var(--pot)" stroke-width="4"><path d="M{CX - 60} {TOPE - 2}h120" stroke-width="7" stroke-linecap="round"/><path d="M{CX - 50} {TOPE}L{CX - 36} {BASE}H{CX + 36}L{CX + 50} {TOPE}M{CX - 22} {TOPE + 8}L{CX - 16} {BASE}M{CX + 22} {TOPE + 8}L{CX + 16} {BASE}M{CX} {TOPE + 8}V{BASE}"/></g>
  {@html planta}
</svg>
