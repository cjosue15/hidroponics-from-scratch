// Tablas que usan los experimentos y la portada.
// [símbolo, nombre, móvil, función, síntoma]
export const ELEMENTOS = [
  ['N', 'Nitrógeno', 1, 'Proteínas y clorofila. Es el que más se consume.', 'Hojas viejas de un amarillo uniforme y planta pequeña.'],
  ['P', 'Fósforo', 1, 'Energía (ATP), raíces y flores.', 'Hojas viejas oscuras o moradas y crecimiento frenado.'],
  ['K', 'Potasio', 1, 'Regula el agua y el azúcar; calidad del fruto.', 'Bordes quemados en hojas viejas.'],
  ['Mg', 'Magnesio', 1, 'Átomo central de la clorofila.', 'Hojas viejas amarillas entre nervios verdes.'],
  ['Ca', 'Calcio', 0, 'Paredes celulares. Viaja solo con la transpiración.', 'Puntas quemadas en hojas nuevas; en tomate, base del fruto negra.'],
  ['S', 'Azufre', 0, 'Forma parte de algunas proteínas.', 'Hojas nuevas de un amarillo uniforme.'],
  ['Fe', 'Hierro', 0, 'Necesario para fabricar clorofila.', 'Hojas nuevas amarillas con nervios verdes. Suele ser pH alto.'],
  ['Mn', 'Manganeso', 0, 'Participa en la fotosíntesis.', 'Moteado amarillo en hojas nuevas.'],
  ['B', 'Boro', 0, 'Crecimiento de las puntas.', 'Brotes deformes o muertos.'],
  ['Zn', 'Zinc', 0, 'Hormonas de crecimiento.', 'Hojas nuevas pequeñas y muy juntas.'],
  ['Cu', 'Cobre', 0, 'Enzimas.', 'Hojas nuevas mustias y retorcidas. Es raro.'],
  ['Mo', 'Molibdeno', 1, 'Permite usar el nitrato.', 'Se parece a la falta de nitrógeno. Es raro.'],
  ['Cl', 'Cloro', 1, 'Equilibrio de agua en las células.', 'Casi nunca falta: ya viene en el agua.'],
  ['Ni', 'Níquel', 1, 'Permite procesar la urea.', 'Casi nunca falta: bastan trazas.'],
];

export const SISTEMAS = [
  ['kratky', 'Kratky', 'Depósito quieto. El nivel baja y deja raíces al aire.', 'Muy fácil', 'No depende de la luz eléctrica', 'Lechuga, hierbas'],
  ['dwc', 'Agua profunda (DWC)', 'Raíces sumergidas con un aireador burbujeando.', 'Fácil', 'Horas de margen sin aire', 'Lechuga, albahaca'],
  ['nft', 'Película (NFT)', 'Una lámina fina de agua corre por un canal inclinado.', 'Media', 'Minutos u horas sin bomba', 'Hojas verdes'],
  ['flujo', 'Inundación y drenaje', 'Una bandeja se llena y se vacía varias veces al día.', 'Media', 'El sustrato guarda agua un rato', 'Casi todo'],
  ['goteo', 'Goteo', 'Un gotero riega cada maceta con sustrato.', 'Media', 'El sustrato guarda agua; se atascan goteros', 'Tomate, fresa, pepino'],
  ['aero', 'Aeroponía', 'Raíces al aire, rociadas con niebla fina.', 'Difícil', 'Minutos sin bomba', 'Expertos'],
];

export const LISTA = [
  ['Depósito opaco de 20 L con tapa', 'Plástico apto para alimentos (PEAD o PP).'],
  ['4 cestas de 5 cm y arcilla expandida', 'Haz los agujeros con broca de corona, a unos 15–20 cm.'],
  ['Aireador, manguera, piedra difusora y válvula antirretorno', 'La válvula evita que el agua vuelva a la bomba si se va la luz.'],
  ['Medidor de pH y líquidos de calibración 4 y 7', 'Es la compra en la que no conviene ahorrar.'],
  ['Medidor de EC en mS/cm', 'Con compensación de temperatura.'],
  ['Fertilizante hidropónico A y B', 'Que incluya calcio y micronutrientes.'],
  ['pH− (y un poco de pH+)', 'Con guantes y gafas.'],
  ['Lámpara LED blanca y temporizador', 'De 14 a 16 h. Que publique su PPFD.'],
  ['Cubos de germinación y semillas de lechuga', 'Una variedad de hoja suelta es la más agradecida.'],
  ['Termómetro de agua', 'Para mantenerte entre 18 y 22 °C.'],
];

export const MATERIALES = [
  ['Depósito opaco de 40 L o más, con tapa', 'De 3 a 5 L por lechuga, más el hueco para el agua que vuelve.'],
  ['Bomba sumergible con prefiltro', 'Elegida por su curva a tu altura. Mejor si compras dos.'],
  ['Manguera opaca de 16 mm interior y válvula de paso', 'Oscura, para que no crezcan algas.'],
  ['Colector con tapón y microtubos', 'Una salida por canal.'],
  ['4 canales de cultivo de 2 m', 'De perfil plano y material apto para alimentos.'],
  ['Tubo de retorno de 32 mm interior o más', 'Con codos suaves y rejilla.'],
  ['Soporte rígido y nivel', 'Regulable, para ajustar la pendiente.'],
  ['Abrazaderas, juntas pasamuros y cinta de teflón', 'Una abrazadera por unión.'],
  ['Interruptor de nivel y enchufe con diferencial de 30 mA', 'Protegen la bomba y a ti.'],
  ['Jarra medidora, papel de cocina y cronómetro', 'Para probar fugas y caudal.'],
];

export const FUENTES = [
  ['Oklahoma State University: guía de EC y pH para hidroponía', 'https://extension.okstate.edu/fact-sheets/electrical-conductivity-and-ph-guide-for-hydroponics.html', 'EC y pH de albahaca y tomate'],
  ['Oklahoma State University: hoja HLA-6722', 'https://pods.okstate.edu/fact-sheets/HLA-6722pod.pdf', 'EC y pH de fresa'],
  ['Garden Myths: control con EC y pH', 'https://www.gardenmyths.com/using-conductivity-ec-and-ph-measurements-to-control-hydroponic-solutions/', 'EC de lechuga (tabla reproducida)'],
  ['Cornell CEA: hojas verdes', 'https://cea.cals.cornell.edu/files/2019/06/GPNOctober2016_LeafyGreens.pdf', 'pH, DLI y oxígeno'],
  ['Cornell: manual de lechuga hidropónica', 'https://haifa-group.com/sites/default/files/crop/Hydroponic%20Lettuce%20Handbook_0.pdf', 'Umbrales de oxígeno disuelto'],
  ['University of Kentucky: lechuga hidropónica', 'https://ccd.uky.edu/sites/default/files/2026-02/ccd-cp-63_hydrolettuce-updated_accessible.pdf', 'DLI, clima y pH'],
  ['University of Hawaiʻi: método Kratky', 'https://www.ctahr.hawaii.edu/oc/freepubs/pdf/vc-1.pdf', 'Cultivo sin circulación'],
  ['University of Missouri: soluciones nutritivas', 'https://extension.missouri.edu/publications/g6984', 'Fertilizantes y alcalinidad'],
  ['Penn State: nutrición en hidroponía', 'https://extension.psu.edu/hydroponics-systems-and-principles-of-plant-nutrition-essential-nutrients-function-deficiency-and-excess', 'Funciones y carencias'],
  ['Oregon State University: técnica NFT', 'https://extension.oregonstate.edu/catalog/pub/em9457', 'Pendiente mínima de los canales'],
  ['Virginia Tech: sistemas NFT', 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/SPES/spes-463/spes-463.html', 'Canales y tubo colector'],
  ['Wikipedia: Nutrient film technique', 'https://en.wikipedia.org/wiki/Nutrient_film_technique', 'Caudal por canal'],
  ['Penn State: programas y recetas de solución nutritiva', 'https://extension.psu.edu/hydroponics-systems-nutrient-solution-programs-and-recipes', 'Receta de hojas y grados de las sales'],
  ['Penn State: calcular una receta paso a paso', 'https://extension.psu.edu/hydroponics-systems-using-the-two-basic-equations-to-calculate-a-nutrient-solution-recipe', 'Método de la calculadora'],
  ['University of Florida: solución nutritiva para tomate', 'https://ask.ifas.ufl.edu/publication/CV216', 'Receta de tomate por etapas'],
  ['University of Florida: fertilización de hortalizas de invernadero', 'https://ask.ifas.ufl.edu/publication/CV265', 'Carencias y competencia entre nutrientes'],
  ['University of Arizona: nutrición de cultivos en invernadero', 'https://www.ceac.arizona.edu/sites/default/files/Ch10.pdf', 'Recetas de tomate y pepino'],
  ['Greenhouse Grower: pepino hidropónico', 'https://www.greenhousegrower.com/production/everything-you-need-to-know-about-hydroponic-cucumber-production/', 'EC y potasio del pepino'],
];
