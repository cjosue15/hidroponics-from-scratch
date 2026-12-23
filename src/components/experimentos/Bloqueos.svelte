<script>
  import Casos from '../Casos.svelte';
  const OPC = ['Falta en el agua', 'Está en el agua, pero no entra', 'Hay demasiadas sales'];
  const CASOS = [
    ['Tomate con fruto. Hojas de abajo amarillas entre los nervios. pH 6.0. Análisis: 40 ppm de magnesio y 600 de potasio.', { old: '#e3d766' }, 1, OPC, '40 ppm de magnesio es lo que pide la receta. El potasio pasa con mucho de los 200–360 ppm de las recetas y compite con él. Baja el potasio; no añadas magnesio.'],
    ['Lechuga con agua de ósmosis y un fertilizante que no declara calcio. Puntas nuevas quemadas. pH 5.9, EC 1.4, buena ventilación.', { edge: '#96582a' }, 0, OPC, 'La ósmosis no trae calcio y el fertilizante tampoco. La EC parece correcta porque suma las demás sales.'],
    ['Lechuga casi lista. Puntas nuevas quemadas. Calcio 90 ppm, pH 5.9, EC 1.4. Mucha luz, humedad muy alta y ningún ventilador.', { edge: '#96582a' }, 1, OPC, 'El calcio viaja con el agua que la hoja transpira. Sin aire en movimiento no llega a las puntas. Se arregla con un ventilador, no con más calcio.'],
    ['Pepino mustio a mediodía, con bordes secos. EC 4.2 y subiendo, pH 6.0, raíces blancas, agua a 21 °C.', ['ecHigh', 'dry'], 2, OPC, 'A la raíz le cuesta absorber agua con tantas sales. Vacía una parte y rellena con agua sola.'],
    ['Albahaca con hojas nuevas casi blancas y nervios verdes. Hierro 2 ppm, pH 7.5.', ['phHigh'], 1, OPC, 'Hay hierro de sobra. A pH 7.5 la raíz no lo aprovecha: baja el pH.'],
  ];
</script>
<Casos casos={CASOS} fallo="No encaja. Compara la cifra del análisis con la receta y mira pH, EC y ambiente." />
