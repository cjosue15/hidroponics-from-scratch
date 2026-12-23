<script>
  let { id, label, min = 0, max, step = 'any', value = $bindable() } = $props();
</script>
<label for={id}>{label}<input type="number" inputmode="decimal" {id} {min} {max} {step} bind:value></label>
