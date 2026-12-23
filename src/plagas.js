// Plagas y enfermedades: señales, primera medida y casos para investigar. Sin DOM.
// `id` elige el dibujo de Lupa.svelte. `fotos` es una página con imágenes reales para comparar.
export const PROBLEMAS = [
  { id: 'pulgon', nombre: 'Pulgón', tipo: 'Plaga', senal: 'Grupos de insectos blandos en brotes y envés, pieles blancas vacías y una melaza pegajosa.', medida: 'Tíralos con un chorro de agua por la mañana. Casi ninguno logra volver.', fotos: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7404.html' },
  { id: 'mosca', nombre: 'Mosca blanca', tipo: 'Plaga', senal: 'Al mover la planta sale una nube de mosquitas blancas. En el envés quedan escamas y melaza.', medida: 'Quita las hojas más cargadas y pon trampas amarillas para ver si baja.', fotos: 'https://ipm.ucanr.edu/home-and-landscape/whiteflies/' },
  { id: 'arana', nombre: 'Araña roja', tipo: 'Plaga', senal: 'Puntitos claros en la hoja, motas que se mueven en el envés y, si hay muchas, telaraña fina.', medida: 'Aísla la planta y moja el envés con agua a diario. No dejes que pase sed.', fotos: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7405.html' },
  { id: 'trips', nombre: 'Trips', tipo: 'Plaga', senal: 'Zonas plateadas con puntitos negros brillantes, que son sus excrementos.', medida: 'Quita las hojas dañadas y cuelga trampas azules o amarillas.', fotos: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7429.html' },
  { id: 'mosquito', nombre: 'Mosquito del sustrato', tipo: 'Plaga', senal: 'Mosquitos oscuros que corren por el sustrato húmedo. Sus larvas viven dentro y comen raíz.', medida: 'Deja secar la capa de arriba entre riegos y elimina las algas.', fotos: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7448.html' },
  { id: 'oidio', nombre: 'Oídio', tipo: 'Enfermedad', senal: 'Polvo blanco en las dos caras de la hoja.', medida: 'Retira las hojas con las primeras manchas. Da más luz y espacio, y no te pases de nitrógeno.', fotos: 'https://ipm.ucanr.edu/home-and-landscape/powdery-mildew-on-vegetables/' },
  { id: 'mildiu', nombre: 'Mildiu', tipo: 'Enfermedad', senal: 'Manchas amarillas arriba y pelusa gris violácea debajo. En el pepino, los nervios las cortan en ángulos.', medida: 'Retira las hojas manchadas, no mojes el follaje y baja la humedad.', fotos: 'https://ipm.ucanr.edu/home-and-landscape/downy-mildew-on-cucurbits/' },
  { id: 'raiz', nombre: 'Pudrición de raíz', tipo: 'Enfermedad', senal: 'Raíces marrones y blandas que se deshacen al tocarlas.', medida: 'Retira la planta más afectada, renueva la solución y mantenla fresca y con aire.', fotos: 'https://www.pubs.ext.vt.edu/SPES/spes-834-pythium-root-rot-in-hydroponic-lettuce-identification-prevention-and-management.html' },
];

export const REVISIONES = [['enves', 'Envés'], ['brotes', 'Brotes'], ['raiz', 'Raíz'], ['sustrato', 'Sustrato'], ['trampa', 'Trampa amarilla'], ['medidores', 'Medidores']];
export const MINIMO = 2;   // revisiones antes de poder dar una causa

// hallazgos: [texto, dibujo de lupa opcional]. aspecto: ids de `look` en dibujo.js o colores sueltos.
// causa y medida: [opciones, índice correcto, explicación, qué decir si falla]
export const CASOS = [
  {
    texto: 'Pepino con las hojas de abajo pálidas, llenas de puntitos claros. La semana ha sido calurosa y seca.',
    aspecto: { old: '#c3cc74' },
    hallazgos: {
      enves: ['Motas diminutas que caminan, y una telaraña muy fina entre los nervios.', 'arana'],
      brotes: ['Verdes y sanos.'], raiz: ['Blanca y firme.'], sustrato: ['Húmedo, sin insectos.'],
      trampa: ['Vacía.'], medidores: ['EC 2.2, pH 5.8. Aire a 30 °C y 35 % de humedad.'],
    },
    causa: [['Falta de magnesio', 'Araña roja', 'Trips'], 1, 'La telaraña es la señal. La trampa está vacía porque los ácaros no vuelan.', 'Mira el envés: hay algo que una carencia o un trips no dejarían.'],
    medida: [['Añadir sulfato de magnesio', 'Aislar la planta y mojar el envés', 'Subir la EC'], 1, 'El agua los arrastra. Repite a diario, por la mañana para que la hoja se seque, y revisa las plantas vecinas.', 'El agua del tanque está bien. Actúa sobre lo que hay en la hoja.'],
  },
  {
    texto: 'Tomate con las hojas de abajo amarillas y los nervios todavía verdes. Ha empezado a dar fruto.',
    aspecto: ['def-Mg'],
    hallazgos: {
      enves: ['Limpio. Ni motas, ni pelusa, ni telaraña.'], brotes: ['Verdes, sin deformar.'], raiz: ['Crema y firme.'],
      sustrato: ['Húmedo, sin insectos.'], trampa: ['Un mosquito suelto.'],
      medidores: ['EC 1.8, pH 6.2. La etiqueta del fertilizante no menciona el magnesio.'],
    },
    causa: [['Araña roja', 'Un virus', 'Falta de magnesio'], 2, 'No hay ninguna señal de culpable. El dibujo es regular, empieza en hojas viejas y la etiqueta lo confirma.', 'No has encontrado ninguna señal de un organismo. Mira qué hojas fallan y qué dice la etiqueta.'],
    medida: [['Aportar el magnesio que falta', 'Rociar jabón potásico', 'Arrancar la planta'], 0, 'Usa un fertilizante completo o calcula la dosis con la calculadora. Las hojas nuevas te dirán si funcionó.', 'No hay ningún organismo que eliminar.'],
  },
  {
    texto: 'Lechuga con las hojas nuevas arrugadas y dobladas. Las puntas no están quemadas.',
    aspecto: { young: '#a5c95c', droop: 8 },
    hallazgos: {
      enves: ['Grupos de insectos verdes y blandos, con pieles blancas vacías alrededor.', 'pulgon'],
      brotes: ['Pegajosos al tacto, con más insectos en los pliegues.', 'pulgon'], raiz: ['Blanca y firme.'],
      sustrato: ['La esponja de siembra está limpia.'], trampa: ['Un insecto verde con alas.'], medidores: ['EC 1.4, pH 5.8. Agua a 20 °C.'],
    },
    causa: [['Pulgón', 'Falta de calcio', 'Mosca blanca'], 0, 'El culpable está a la vista. La falta de calcio quema las puntas y no deja la hoja pegajosa.', 'Fíjate en lo que hay en el envés y en si están quemadas las puntas.'],
    medida: [['Echar jabón en el tanque', 'Añadir calcio', 'Quitarlos con un chorro de agua'], 2, 'Sujeta la planta y moja el envés, sin que el agua sucia caiga al tanque. Revisa de nuevo a los dos días.', 'El tanque está bien, y lo que eches en él llega a todas las plantas.'],
  },
  {
    texto: 'Pepino con los bordes de las hojas marrones y secos. En el sustrato hay algo blanco.',
    aspecto: ['ecHigh'],
    hallazgos: {
      enves: ['Limpio. El borde está seco, sin pelusa.'], brotes: ['Pequeños y oscuros, sin insectos.'], raiz: ['Clara, con alguna punta seca.'],
      sustrato: ['Una costra blanca y dura que cruje. No es polvo ni pelusa.'], trampa: ['Vacía.'],
      medidores: ['EC 3.9 y subiendo cada día, pH 5.9. El nivel del tanque baja.'],
    },
    causa: [['Oídio', 'Mildiu', 'Exceso de sales'], 2, 'La costra es fertilizante seco y la EC lo confirma: la planta bebe más de lo que come.', 'Lo blanco no está en la hoja. Compara la EC con la del pepino con fruto: de 2 a 3.'],
    medida: [['Quitar todas las hojas dañadas', 'Diluir con agua sola', 'Añadir potasio'], 1, 'Baja la EC a su rango y riega hasta que drene para arrastrar la costra. Los bordes secos no se recuperan.', 'Eso no baja la cantidad de sales.'],
  },
  {
    texto: 'Pepino en un invernadero que se cierra de noche, con manchas amarillas en las hojas. Por la mañana gotea el techo.',
    aspecto: { old: '#c9bd4e' },
    hallazgos: {
      enves: ['Pelusa gris violácea justo debajo de cada mancha. Los nervios la cortan en ángulos.', 'mildiu'],
      brotes: ['Todavía verdes.'], raiz: ['Blanca y firme.'], sustrato: ['Húmedo, sin insectos.'], trampa: ['Dos mosquitos.'],
      medidores: ['EC 2.3, pH 5.9. La humedad pasa del 90 % toda la noche.'],
    },
    causa: [['Mildiu', 'Oídio', 'Falta de magnesio'], 0, 'La pelusa por debajo y las manchas con ángulos lo delatan. El oídio sería polvo blanco en las dos caras.', 'Mira de qué color es la pelusa, en qué cara está y qué forma tienen las manchas.'],
    medida: [['Lavar las hojas cada tarde', 'Añadir magnesio', 'Retirar las hojas manchadas y sacar la humedad'], 2, 'Necesita hojas mojadas para infectar. Mete las hojas en una bolsa y ventila antes de que anochezca.', 'Piensa en qué necesita el mildiu para infectar una hoja.'],
  },
  {
    texto: 'Lechuga mustia a mediodía, con el depósito lleno. Comparte el tanque con otras tres.',
    aspecto: ['roots'],
    hallazgos: {
      enves: ['Limpio.'], brotes: ['Caídos, sin insectos.'], raiz: ['Marrón y blanda. Se deshace entre los dedos y huele mal.', 'raiz'],
      sustrato: ['Algas verdes en la esponja de siembra.'], trampa: ['Tres mosquitos.'], medidores: ['EC 1.4, pH 5.9. Agua a 27 °C.'],
    },
    causa: [['Le falta agua', 'Pudrición de raíz', 'Mosquito del sustrato'], 1, 'Hay agua, pero la raíz está podrida y no puede tomarla. El agua caliente favorece al organismo que la pudre y guarda menos oxígeno.', 'Agua no falta. Mira el órgano que tiene que tomarla.'],
    medida: [['Retirarla y renovar el agua, fresca y con aire', 'Rellenar el depósito', 'Subir la EC'], 0, 'El agua compartida lleva la infección a las demás. Limpia y desinfecta el tanque antes de llenarlo.', 'Las otras tres lechugas beben de la misma agua.'],
  },
];
