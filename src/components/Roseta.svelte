<script>
  import D from '../dibujo.js';
  let { size, etiqueta } = $props();   // 0: solo la semilla
</script>
<svg viewBox="0 0 320 270" role="img" aria-label={etiqueta}>
  <rect width="320" height="270" fill="var(--air)"/>
  {#if size > .15}<rect y="206" width="320" height="64" fill="var(--w1)"/><rect y="180" width="320" height="10" fill="var(--tray)"/>{/if}
  <path d="M134 180h52l-8 40h-36z" fill="var(--pot)"/>
  {#if size}{@html D.plant('lechuga', 160, 182, size, D.look([], 1), 190)}{:else}<ellipse cx="160" cy="180" rx="6" ry="2.5" fill="#e8d9a8"/>{/if}
</svg>
