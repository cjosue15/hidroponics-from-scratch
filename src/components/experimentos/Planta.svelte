<script>
  import D from '../../dibujo.js';
  let { aspecto, etiqueta } = $props();
</script>
<svg viewBox="0 0 240 190" role="img" aria-label={etiqueta}><rect width="240" height="190" fill="var(--air)"/><path d="M88 158h64l-9 26h-46z" fill="var(--pot)"/>{@html D.plant('albahaca', 120, 160, .95, aspecto, 104)}</svg>
