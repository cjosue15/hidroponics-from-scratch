<script>
  import D from '../../dibujo.js';
  import { ELEMENTOS } from '../../datos.js';
  import Grupo from '../Grupo.svelte';
  import Planta from './Planta.svelte';
  const TONOS = { P: '#6b5480', K: null, Mg: '#e3d766', Ca: null, Fe: '#f3e886' }, COMUN = '#e3cf52';
  let id = $state('N');
  const e = $derived(ELEMENTOS.find(x => x[0] === id));
  const [sy, nombre, movil, funcion, sintoma] = $derived(e);
  const aspecto = $derived.by(() => {
    const k = D.look([], 1);
    if (['Cl', 'Ni'].includes(sy)) return k;
    const tono = sy in TONOS ? TONOS[sy] : COMUN;
    if (tono) k[movil ? 'old' : 'young'] = tono;
    if (sy === 'K' || sy === 'Ca') k.edge = '#96582a';
    return k;
  });
</script>
<h3>Quítale un mineral a la planta</h3>
<Grupo class="els" opciones={ELEMENTOS.map(x => [x[0], x[0]])} bind:value={id} />
<div class="sys" aria-live="polite"><Planta {aspecto} etiqueta="Planta con falta de {nombre}" />
  <div><p class="big">{sy}</p><p><b>{nombre}.</b> {funcion}</p><p><b>Si falta:</b> {sintoma}</p><p class="mut">{movil ? 'Móvil: mira las hojas viejas, las de abajo.' : 'Poco móvil: mira las hojas nuevas, las de arriba.'}</p></div></div>
