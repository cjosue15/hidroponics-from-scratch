<script>
  // SVG que se dibuja a la medida de su caja. `pintar(svg)` se repite si cambian sus datos o el tamaño.
  let { pintar, ...resto } = $props();
  let svg, medida = $state('');
  $effect(() => {
    const ro = new ResizeObserver(() => { medida = svg.clientWidth + 'x' + svg.clientHeight; });
    ro.observe(svg);
    return () => ro.disconnect();
  });
  $effect(() => { medida; pintar(svg); });
</script>
<svg bind:this={svg} role="img" {...resto}></svg>
