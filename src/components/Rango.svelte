<script>
  let { id, label, min, max, step, unidad = '', formato = v => v, value = $bindable() } = $props();
</script>
<label for={id}>{label} <output>{formato(value)}{unidad && ' ' + unidad}</output><input type="range" {id} {min} {max} {step} bind:value style:--p={(value - min) / (max - min)}></label>
