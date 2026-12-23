<script>
  import Casos from '../Casos.svelte';
  const CASOS = [
    ['Hojas nuevas amarillas con nervios verdes. EC 1.5, pH 7.3.', ['phHigh'], 1, ['Falta hierro en el fertilizante', 'pH alto que bloquea el hierro', 'Exceso de luz'], 'El hierro es poco móvil, así que falla en hojas nuevas. Con pH 7.3 está en el agua, pero no disponible. Baja el pH.'],
    ['Hojas de abajo amarillas por completo. EC 0.4, pH 5.9.', ['ecLow'], 0, ['Falta nutriente, sobre todo nitrógeno', 'pH bajo', 'Falta de oxígeno'], 'La EC delata un tanque agotado. Añade A y B hasta el rango del cultivo.'],
    ['Bordes marrones. EC 3.1 y subiendo, nivel de agua bajando.', ['ecHigh'], 2, ['Falta agua en las hojas por poca luz', 'Hongo en la hoja', 'Exceso de sales'], 'Beben más de lo que comen y las sales se concentran. Diluye con agua.'],
    ['Planta mustia con el depósito lleno. Agua a 28 °C, raíz marrón.', ['oxygen', 'roots'], 1, ['Le falta agua', 'La raíz se asfixia', 'Le falta calcio'], 'Hay agua, pero una raíz sin oxígeno no puede absorberla. Enfría, airea y retira la raíz podrida.'],
  ];
</script>
<Casos casos={CASOS} fallo="No encaja con las mediciones. Mira qué hojas fallan y qué valor está fuera de rango." />
