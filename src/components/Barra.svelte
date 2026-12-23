<script>
  let { nombre, v } = $props();
  const pc = $derived(Math.round(v * 100));
</script>
<div class="bar"><span>{nombre}</span><div class="trk"><i class={{ lo: v < .55 }} style:width="{pc}%"></i></div><span>{pc} %</span></div>
