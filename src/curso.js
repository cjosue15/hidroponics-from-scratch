// Contenido del curso. `w` es el nombre de un widget de app.js; `mission`, la práctica recomendada.
// Cada pregunta: [enunciado, [opciones], índice correcto, explicación]
export const CURSO = [
{ id: 'suelo', title: 'Qué hacía la tierra por ti', min: 8,
  lead: 'La planta nunca necesitó tierra. Necesitaba cinco servicios que la tierra daba gratis, y ahora los das tú.',
  html: `
<p>Piensa en la tierra como una plataforma gestionada: guarda agua, libera nutrientes a su ritmo y amortigua tus errores. La hidroponía es montar esos servicios por tu cuenta. Ganas control y velocidad, y pierdes el colchón.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Servicio</th><th>En la tierra</th><th>En hidroponía</th></tr></thead><tbody>
<tr><td><b>Agua</b></td><td>Retenida entre partículas</td><td>Depósito, película o riego</td></tr>
<tr><td><b>Minerales</b></td><td>Se liberan poco a poco</td><td>Sales ya disueltas, medidas con la EC</td></tr>
<tr><td><b>Oxígeno para la raíz</b></td><td>Poros con aire</td><td>Aireador, caída de agua o cámara de aire</td></tr>
<tr><td><b>Sostén</b></td><td>El peso del suelo</td><td>Cesta, espuma, arcilla expandida o tutor</td></tr>
<tr><td><b>Estabilidad</b></td><td>Arcilla y materia orgánica amortiguan</td><td>Volumen de agua, alcalinidad y tus mediciones</td></tr>
</tbody></table></div>
<h3>De qué está hecha una planta</h3>
<p>Casi todo el peso seco sale del aire y del agua: carbono del CO₂, e hidrógeno y oxígeno. Los minerales son una fracción pequeña, pero sin uno solo de ellos el crecimiento se frena. El fertilizante no es la comida de la planta: la comida es el azúcar que fabrica con luz. Los minerales son las piezas para construir la maquinaria.</p>
<h3>La regla que explica casi todo</h3>
<p>La <b>ley del mínimo</b> dice que crece al ritmo del recurso más escaso. Es un cuello de botella: si falta luz, añadir nutrientes no acelera nada. Antes de «mejorar» algo, pregúntate cuál es hoy el factor limitante.</p>`,
  quiz: [
    ['Tu lechuga crece lenta con pH y EC perfectos, junto a una ventana oscura. ¿Qué haces?', ['Subir la EC', 'Dar más luz', 'Cambiar la solución'], 1, 'La luz es el cuello de botella. Más nutrientes no compensan la falta de energía.'],
    ['¿Por qué un error se nota antes en hidroponía que en tierra?', ['Las plantas son más débiles', 'Hay menos amortiguación alrededor de la raíz', 'El agua lleva menos nutrientes'], 1, 'La tierra absorbe cambios; un tanque pequeño los transmite enseguida.']] },

{ id: 'sistemas', title: 'Elige cómo llega el agua a la raíz', min: 9, w: 'sistemas',
  lead: 'Todos los sistemas resuelven el mismo problema: agua y oxígeno a la vez. Cambia cómo lo hacen y qué pasa cuando algo falla.',
  html: `
<h3>Mi recomendación para empezar</h3>
<p>Empieza con <b>Kratky</b> o con <b>cultivo en agua profunda (DWC)</b> y lechuga. Kratky no usa electricidad: el nivel baja, y la parte de la raíz que queda al aire toma el oxígeno. DWC añade un aireador y te deja practicar mediciones durante todo el ciclo. Deja NFT y aeroponía para después: sin bomba, sus raíces se secan en poco tiempo.</p>
<p>En Kratky no rellenes hasta la tapa. Si sumerges las raíces que ya se habían adaptado al aire, las ahogas.</p>
<h3>El sustrato no alimenta</h3>
<p>Lana de roca, espuma, perlita, fibra de coco y arcilla expandida solo sostienen y reparten agua y aire. La fibra de coco puede retener calcio, y la lana de roca suele ser alcalina: remójala antes en agua con pH 5.5.</p>`,
  quiz: [
    ['¿De dónde sale el oxígeno en Kratky?', ['De las hojas', 'Del aire entre la tapa y el agua', 'Del fertilizante'], 1, 'Por eso el nivel debe bajar durante el cultivo.'],
    ['Se corta la luz cinco horas en verano. ¿Qué sistema corre más riesgo?', ['Kratky', 'DWC de 60 L', 'NFT'], 2, 'En NFT solo hay una película de agua. Sin bomba no queda reserva.']] },

{ id: 'nutrientes', title: 'Los minerales y sus pistas', min: 12, w: 'nutrientes',
  lead: 'Son catorce minerales. No hace falta memorizarlos: aprende dónde aparece cada síntoma y tendrás medio diagnóstico.',
  html: `
<h3>Móvil o inmóvil: la pista clave</h3>
<p>Algunos nutrientes se pueden desmontar de una hoja vieja y enviar a una nueva. Si faltan, <b>sufren primero las hojas de abajo</b>. Otros quedan fijos donde se usaron: si faltan, <b>sufren las hojas nuevas</b>. Mira dónde está el daño antes que su color.</p>
<h3>Por qué el fertilizante viene en A y B</h3>
<p>Concentrados y juntos, el calcio reacciona con sulfatos y fosfatos y forma un sólido que la raíz no puede usar. Por eso el calcio va en un bote y los sulfatos y fosfatos en otro. Diluidos en el tanque conviven bien.</p>
<ol><li>Llena el tanque de agua.</li><li>Añade A y mezcla.</li><li>Añade B y mezcla.</li><li>Mide la EC, y al final ajusta el pH.</li></ol>
<p class="warn"><b>Nunca mezcles A y B sin diluir.</b> Si el agua queda turbia o aparece polvo blanco, perdiste nutrientes: tira esa mezcla.</p>
<p>Usa fertilizante <b>formulado para hidroponía</b>. El de tierra suele traer nitrógeno en forma de urea o amonio, contando con microbios del suelo que tu tanque apenas tiene, y muchas veces no incluye calcio.</p>`,
  quiz: [
    ['Amarillean las hojas de abajo y las nuevas siguen verdes. ¿Qué sospechas?', ['Falta de hierro', 'Falta de nitrógeno', 'Falta de calcio'], 1, 'El nitrógeno es móvil: la planta lo saca de las hojas viejas.'],
    ['¿Qué ocurre si juntas A y B concentrados?', ['Nada, ahorras tiempo', 'Precipita calcio y pierdes nutrientes', 'Sube el oxígeno'], 1, 'Se forman sulfato y fosfato de calcio, sólidos y poco aprovechables.']] },

{ id: 'ph', title: 'El pH es el control de acceso', min: 12, w: 'ph', mission: 'primer-tanque',
  lead: 'El pH no alimenta. Decide qué nutrientes, de los que ya están en el agua, puede tomar la raíz.',
  html: `
<h3>Qué mide</h3>
<p>Mide la acidez en escala logarítmica: cada punto multiplica por diez. Un pH de 5 es diez veces más ácido que 6 y cien veces más que 7. Por eso pasar de 6.0 a 6.3 es poca cosa, pero de 6 a 7 es mucho.</p>
<h3>El rango útil</h3>
<p>Para la mayoría de los cultivos, <b>de 5.5 a 6.5</b>. No persigas un número exacto: una deriva lenta dentro de esa franja es normal. Corrige cuando se salga, no cada vez que se mueva.</p>
<h3>Por qué se mueve solo</h3>
<ul><li><b>La planta come nitrato</b> y suelta iones que alcalinizan: el pH sube. Es lo habitual con plantas sanas.</li><li><b>La planta come amonio</b> y suelta acidez: el pH baja.</li><li><b>El agua de relleno</b> aporta alcalinidad: el pH sube.</li><li><b>El CO₂ escapa</b> tras añadir ácido: el pH rebota en unas horas.</li></ul>
<h3>Cómo corregirlo sin pasarte</h3>
<ol><li>Mide con el agua mezclada.</li><li>Añade una dosis pequeña.</li><li>Mezcla y espera al menos 15 minutos.</li><li>Mide otra vez y decide.</li></ol>
<p class="warn"><b>Seguridad.</b> Los correctores de pH son ácidos y bases corrosivos. Usa guantes y gafas, echa siempre el ácido sobre el agua y nunca al revés, no mezcles pH+ con pH− y guárdalos lejos de los niños.</p>`,
  quiz: [
    ['¿Cuánto más ácido es un pH 5 que un pH 7?', ['2 veces', '20 veces', '100 veces'], 2, 'Dos puntos en escala logarítmica: 10 × 10.'],
    ['Hojas nuevas amarillas con nervios verdes, EC correcta y pH 7.4. ¿Qué haces?', ['Añadir más hierro', 'Bajar el pH', 'Subir la EC'], 1, 'El hierro está en el agua, pero a pH alto no está disponible. Es un problema de acceso, no de cantidad.'],
    ['El pH pasó de 5.8 a 6.1 en dos días. ¿Qué haces?', ['Nada, está en rango', 'Dosis fuerte de pH−', 'Cambiar toda el agua'], 0, 'Está dentro de la franja. Corregir de más crea oscilaciones.']] },

{ id: 'ec', title: 'La EC mide cuánto, no qué', min: 11, w: 'ec', mission: 'ec-alta',
  lead: 'Las sales disueltas conducen electricidad. El medidor te da la concentración total, sin decirte qué sales son.',
  html: `
<h3>Una suma, no una lista</h3>
<p>La EC es como el tamaño total de una carpeta: sabes cuánto pesa, no qué archivos contiene. Con el tiempo puede marcar 1.5 y estar llena de sales que la planta no quiere. Por eso se renueva la solución, por ejemplo cada dos o tres semanas en tanques pequeños.</p>
<h3>Lee la tendencia</h3>
<div class="scroll"><table class="stack"><thead><tr><th>Nivel de agua</th><th>EC</th><th>Significa</th><th>Acción</th></tr></thead><tbody>
<tr><td>Baja</td><td><b>Sube</b></td><td>Beben más de lo que comen</td><td>Rellenar solo con agua</td></tr>
<tr><td>Baja</td><td><b>Estable</b></td><td>Concentración acertada</td><td>Rellenar con solución igual</td></tr>
<tr><td>Baja</td><td><b>Baja</b></td><td>Comen más de lo que beben</td><td>Rellenar y añadir nutriente</td></tr>
</tbody></table></div>
<h3>El lío de las ppm</h3>
<p>Los medidores miden EC y algunos la convierten a ppm con dos factores distintos: 500 o 700. Una misma solución de 2.0 mS/cm aparece como 1000 ppm o 1400 ppm. Trabaja siempre en <b>mS/cm</b> (igual a dS/m) y evitas el problema.</p>
<h3>Valores de referencia</h3>
<div class="scroll"><table class="stack"><thead><tr><th>Cultivo</th><th>EC (mS/cm)</th><th>pH</th></tr></thead><tbody>
<tr><td>Lechuga</td><td>1.2–1.8</td><td>5.5–6.0</td></tr><tr><td>Albahaca</td><td>1.0–1.6</td><td>5.5–6.0</td></tr><tr><td>Fresa</td><td>1.8–2.2</td><td>6.0</td></tr><tr><td>Tomate</td><td>2.0–4.0</td><td>6.0–6.5</td></tr></tbody></table></div>
<p>Las plántulas prefieren alrededor de la mitad. Si tu agua ya trae EC, esa parte ocupa sitio pero casi no alimenta. Las guías no siempre coinciden: toma estos valores como punto de partida y observa la planta.</p>`,
  quiz: [
    ['El nivel baja y la EC sube. ¿Con qué rellenas?', ['Agua sola', 'Solución más fuerte', 'Solo parte A'], 0, 'Se fue agua y quedaron las sales. Falta agua.'],
    ['Un foro recomienda 1050 ppm. ¿Qué EC es?', ['Exactamente 1.05', '2.1', 'Depende del factor: 2.1 o 1.5'], 2, '1050 ÷ 500 = 2.1 y 1050 ÷ 700 = 1.5. Sin el factor, el dato no sirve.']] },

{ id: 'agua', title: 'La alcalinidad: por qué el pH rebota', min: 10, w: 'agua', mission: 'agua-dura',
  lead: 'Dos aguas con el mismo pH pueden pedir cantidades de ácido muy distintas. La diferencia es la alcalinidad.',
  html: `
<h3>pH y alcalinidad no son lo mismo</h3>
<p>El pH es la posición; la <b>alcalinidad</b> es la resistencia a moverse. En la mayoría de las aguas es sobre todo bicarbonato, que neutraliza el ácido que añades. Hasta que no lo gastas, el pH apenas baja, y luego cae de golpe.</p>
<h3>Hacer la cuenta</h3>
<p>La alcalinidad se informa en mg/L de CaCO₃. Divide entre 50 y tienes meq/L. Cada meq/L se neutraliza con un meq/L de ácido.</p>
<pre><code>alcalinidad = 200 mg/L CaCO₃  →  200 / 50 = 4 meq/L
tanque      = 20 L            →  4 × 20   = 80 meq
ácido 1 N   = 1 meq por mL    →  hasta 80 mL</code></pre>
<p>Para quedarte en pH 5.8 se neutraliza algo menos del total, y conviene dejar un resto como amortiguador. Los productos comerciales tienen otras concentraciones: guíate por su etiqueta y por tu medidor, no por este número.</p>
<h3>Qué hacer con tu agua</h3>
<ul><li><b>Busca el informe</b> de tu compañía de agua o usa un kit de KH de acuario (1 °dKH ≈ 18 mg/L de CaCO₃).</li><li><b>De 40 a 160 mg/L</b> es manejable. Por encima, el pH tenderá a subir siempre.</li><li><b>Si es muy alta</b>, mezcla con agua de ósmosis o de lluvia limpia.</li><li><b>La ósmosis pura</b> no amortigua: el pH responde a gotas, y necesitas un fertilizante con calcio y magnesio.</li><li><b>Agua ablandada con sal:</b> evítala, cambia calcio por sodio.</li></ul>`,
  quiz: [
    ['Dos aguas con pH 7.6. Una pide 5 mL de ácido y la otra 60. ¿Por qué?', ['Un medidor está roto', 'Distinta alcalinidad', 'Distinta temperatura'], 1, 'El bicarbonato consume ácido antes de que el pH baje.'],
    ['150 mg/L de CaCO₃ en 10 L. ¿Cuántos meq hay?', ['3', '30', '150'], 1, '150 ÷ 50 = 3 meq/L; por 10 L, 30 meq.']] },

{ id: 'ambiente', title: 'Luz, temperatura y oxígeno', min: 11, w: 'luz', mission: 'bomba-rota',
  lead: 'La luz marca el techo de crecimiento. La temperatura del agua decide cuánto oxígeno llega a la raíz.',
  html: `
<h3>Mide la luz como un total diario</h3>
<p><b>PPFD</b> es la luz que llega en un instante (µmol/m²/s) y <b>DLI</b> la acumulada en el día (mol/m²/día). Es la diferencia entre ancho de banda y datos transferidos. Los lúmenes están pensados para el ojo humano y sirven poco aquí.</p>
<pre><code>DLI = PPFD × horas × 0.0036
250 × 16 × 0.0036 = 14.4 mol/m²/día</code></pre>
<p>La lechuga va bien entre 12 y 17. Cerca de 17 necesita aire en movimiento sobre las hojas: sin él, el calcio no llega a las puntas y se queman.</p>
<h3>Agua fresca, raíces vivas</h3>
<p>Cuanto más caliente el agua, menos oxígeno cabe y más consume la raíz. Agua saturada a nivel del mar: unos 9.0 mg/L a 20 °C y 7.5 a 30 °C. Apunta a <b>18–22 °C</b>. Procura estar sobre 6 mg/L; por debajo de 4 el crecimiento se frena, y cerca de 3 aparecen daños.</p>
<h3>Sin luz en el agua</h3>
<p>Luz más nutrientes es igual a algas. Usa depósitos opacos y tapa los huecos. Una raíz sana es blanca o crema y huele a limpio; marrón, blanda y con mal olor indica pudrición.</p>
<h3>Clima del cuarto</h3>
<p>Para hojas verdes, unos 18–24 °C, humedad de 50 a 70 % y un ventilador suave.</p>`,
  quiz: [
    ['200 µmol/m²/s durante 14 h. ¿Qué DLI es?', ['2.8', '10.1', '28'], 1, '200 × 14 × 0.0036 = 10.08.'],
    ['Raíces marrones con agua a 28 °C y aireador encendido. ¿Primer paso?', ['Enfriar el agua', 'Subir la EC', 'Dar más luz'], 0, 'El aireador no puede superar la saturación, y a 28 °C es baja. Además, el calor favorece patógenos.']] },

{ id: 'ciclo', title: 'De la semilla a la cosecha', min: 9, mission: 'cosecha',
  lead: 'Una lechuga tarda de seis a siete semanas desde la siembra. Cada fase pide algo distinto.',
  html: `
<ol class="steps">
<li><b>Días 0–4 · Germinación</b><span>Cubo de sustrato húmedo, no encharcado, a 18–22 °C. Agua sola. La lechuga necesita algo de luz para germinar bien: no la entierres.</span></li>
<li><b>Días 4–14 · Plántula</b><span>Luz desde que asoma, o se estirará. Solución suave: EC de 0.6 a 0.8.</span></li>
<li><b>Días 14–18 · Trasplante</b><span>Cuando la raíz sale del cubo y hay dos o tres hojas verdaderas. El agua debe tocar la base del cubo.</span></li>
<li><b>Días 18–35 · Crecimiento</b><span>EC de 1.2 a 1.6. Mide dos o tres veces por semana. Deja unos 20 cm entre plantas.</span></li>
<li><b>Días 35–50 · Final y cosecha</b><span>Bebe mucho más: revisa a diario. Corta la cabeza entera o solo las hojas exteriores.</span></li></ol>
<h3>Cuánta agua hace falta</h3>
<p>Una lechuga gasta de 3 a 6 litros en todo el ciclo. Un tanque más grande cambia más despacio: con 5 L por planta tendrás margen para olvidarte un día.</p>
<h3>Al terminar</h3>
<p>Vacía, frota y desinfecta con lejía muy diluida, enjuaga bien y deja secar. <b>Nunca mezcles lejía con ácidos (pH−): libera gas cloro, que es tóxico.</b> La solución usada puede regar plantas en tierra; no la viertas en ríos ni desagües pluviales.</p>`,
  quiz: [
    ['Tus plántulas son altas, finas y se doblan. ¿Qué faltó?', ['Nutrientes', 'Luz', 'pH'], 1, 'Se estiran buscando luz. Acerca la lámpara o súbela de intensidad.'],
    ['¿Cuándo hay que medir más a menudo?', ['En germinación', 'En la primera semana del trasplante', 'Con plantas grandes'], 2, 'Una planta grande bebe mucho y mueve pH y EC más rápido.']] },

{ id: 'diagnostico', title: 'Depura la planta', min: 10, w: 'diag',
  lead: 'Diagnosticar una planta se parece a depurar: mira los registros, reproduce, cambia una sola cosa y espera.',
  html: `
<h3>El orden que ahorra tiempo</h3>
<ol><li><b>Raíces y agua:</b> color, olor, nivel, temperatura, bomba en marcha.</li><li><b>pH:</b> con el medidor calibrado.</li><li><b>EC:</b> valor y tendencia.</li><li><b>Luz y clima.</b></li><li><b>Plagas:</b> mira debajo de las hojas.</li><li><b>Solo entonces</b>, una carencia concreta.</li></ol>
<p>La mayoría de las «carencias» son un pH fuera de rango o una raíz enferma. Añadir un suplemento sin comprobarlo es parchear el síntoma.</p>
<h3>Dos reglas</h3>
<ul><li><b>Cambia una variable cada vez</b> y espera de dos a cuatro días.</li><li><b>Mira las hojas nuevas</b> para saber si funcionó. Las dañadas no se recuperan.</li></ul>`,
  quiz: [
    ['Varias hojas se ven mal. ¿Qué revisas primero?', ['Compro un suplemento de magnesio', 'Raíces, bomba y pH', 'Subo la EC'], 1, 'Primero las causas comunes, rápidas de comprobar y más graves.'],
    ['Corregiste el pH hace tres días y las hojas amarillas siguen amarillas, pero las nuevas salen verdes.', ['No funcionó', 'Funcionó', 'Hay que bajar más el pH'], 1, 'El tejido dañado rara vez se recupera. Manda la hoja nueva.']] },

{ id: 'control', title: 'Automatiza con cabeza', min: 12, w: 'control', mission: 'vacaciones',
  lead: 'Aquí juegas en casa: sensores, un lazo de control y alarmas. La parte difícil no es el código, es el retardo.',
  html: `
<h3>El lazo</h3>
<p>El tanque responde tarde: la dosis debe mezclarse y el CO₂ debe escapar. Si tu programa mide y dosifica sin esperar, se pasa. Lo resuelven tres cosas: <b>dosis pequeñas, tiempo de espera y banda muerta</b>.</p>
<pre><code>cada INTERVALO:
  ph = mediana(5 lecturas)
  si ph no es plausible (3..10) o cambió > 1: alarma, no dosificar
  si dosis_hoy >= MAXIMO: alarma, no dosificar
  si ph > OBJETIVO + BANDA: dosificar(acido, DOSIS)
  si ph < OBJETIVO - BANDA: alarma   # mejor avisar que añadir base</code></pre>
<h3>Por dónde empezar</h3>
<ol><li><b>Registrar:</b> un ESP32 con temperatura del agua (DS18B20) y nivel. Barato y fiable.</li><li><b>Avisar:</b> bomba parada, agua caliente, nivel bajo.</li><li><b>Medir pH y EC en continuo:</b> las sondas derivan. Calíbralas y compáralas con un medidor de mano.</li><li><b>Actuar:</b> primero luz y relleno; la dosificación de ácido, al final.</li></ol>
<h3>Diseña para el fallo</h3>
<ul><li>Llena la jeringa o botella de ácido con una cantidad que <b>no pueda matar el tanque</b> aunque se vacíe entera.</li><li>Limita el tiempo de cada bomba por hardware o con un watchdog.</li><li>Las sondas de pH y EC se interfieren en la misma agua: usa módulos aislados o enciéndelas por turnos.</li></ul>
<p class="warn"><b>Agua y electricidad.</b> Conecta todo a un enchufe con diferencial, deja los cables con un bucle por debajo del enchufe para que goteen, y mantén regletas y fuentes por encima del nivel del agua.</p>`,
  quiz: [
    ['Tu dosificador alterna ácido y base todo el día. ¿Qué cambias?', ['Banda más ancha y dosis menor', 'Medir más rápido', 'Ácido más concentrado'], 0, 'Está oscilando. Banda muerta y dosis pequeñas lo calman.'],
    ['La sonda marca pH 11 de repente. ¿Qué debe hacer el programa?', ['Dosificar el máximo de ácido', 'Avisar y no dosificar', 'Vaciar el tanque'], 1, 'Un salto así casi siempre es un sensor roto o fuera del agua.']] },

{ id: 'montaje', title: 'Monta tu primer cultivo real', min: 10, w: 'montaje',
  lead: 'Cuando superes las misiones del laboratorio, un cubo de 20 litros y cuatro lechugas bastan para empezar.',
  html: `
<h3>Rutina</h3>
<div class="scroll"><table class="stack"><thead><tr><th>Frecuencia</th><th>Qué hacer</th></tr></thead><tbody>
<tr><td>Diaria, 1 min</td><td>Mirar hojas, burbujas y nivel</td></tr><tr><td>2–3 por semana</td><td>Medir pH, EC y temperatura; rellenar y anotar</td></tr><tr><td>Semanal</td><td>Mirar raíces y buscar plagas bajo las hojas</td></tr><tr><td>Cada 2–3 semanas</td><td>Renovar la solución</td></tr><tr><td>Mensual</td><td>Calibrar medidores; el de pH, con tampones 7 y 4</td></tr></tbody></table></div>
<p>Guarda la sonda de pH siempre húmeda, en su líquido de almacenamiento y nunca en agua destilada. Una sonda seca es la causa típica de lecturas absurdas.</p>`,
  quiz: [
    ['¿Con qué cultivo empiezas?', ['Tomate', 'Lechuga', 'Fresa'], 1, 'Es rápida, pequeña y tolera errores. El tomate necesita mucha luz, tutor y poda.'],
    ['¿En qué orden preparas el tanque?', ['pH, A, B, agua', 'Agua, A, B, pH', 'A con B, agua, pH'], 1, 'Agua primero, A y B por separado, y el pH al final.']] },
{ id: 'circuito', title: 'Construye un circuito con bomba', min: 20, w: 'circuito',
  lead: 'Un depósito, una bomba que sube el agua y la gravedad que la devuelve. Aprende a dimensionarlo, montarlo y probarlo sin inundar la casa.',
  html: `
<h3>El recorrido del agua</h3>
<ol class="steps">
<li><b>Depósito</b><span>Abajo del todo, opaco y con tapa. Es el único punto donde mides y corriges pH y EC.</span></li>
<li><b>Bomba y prefiltro</b><span>Sumergida. El prefiltro evita que raíces y arcilla la bloqueen.</span></li>
<li><b>Tubería de subida</b><span>Una manguera opaca con una válvula para regular el caudal.</span></li>
<li><b>Colector</b><span>Un tubo cerrado en el extremo, con una salida fina por canal. Debe ser más ancho que las salidas para repartir por igual.</span></li>
<li><b>Canales</b><span>Con pendiente. El agua pasa como una película y la parte alta de la raíz respira.</span></li>
<li><b>Retorno</b><span>Baja solo por gravedad. Tiene que ser mucho más ancho que la subida, porque aquí nada empuja el agua.</span></li></ol>
<h3>Elegir la bomba en cuatro pasos</h3>
<ol><li><b>Caudal:</b> de 1 a 2 L/min por canal.</li><li><b>Altura:</b> mide desde la superficie del agua hasta el punto más alto, no desde el suelo.</li><li><b>Rozamiento:</b> suma lo que roban manguera, codos y filtro. Una manguera estrecha puede costar más que la propia altura.</li><li><b>Margen:</b> busca en la curva del fabricante el caudal <b>a tu altura</b> y añade de un 25 a un 50 %.</li></ol>
<pre><code>4 canales × 1.5 L/min = 6 L/min = 360 L/h
margen del 30 %       → 470 L/h
altura 1.2 m + 0.2 m de rozamiento = 1.4 m
→ busca una bomba que dé 470 L/h A 1.4 m, no "470 L/h"</code></pre>
<p>El número grande de la caja es el caudal sin subir nada. A la altura máxima, el caudal es cero. Es como el ancho de banda anunciado: el real depende del camino.</p>
<h3>Montaje paso a paso</h3>
<ol><li><b>Estructura.</b> Calcula el peso: cada litro pesa 1 kg. Fija el soporte para que no vuelque.</li>
<li><b>Canales.</b> Haz agujeros de 5 cm cada 20 cm para lechuga y lija los bordes. Los canales planos reparten mejor la película que un tubo redondo.</li>
<li><b>Pendiente.</b> Del 2 al 3 %: de 2 a 3 cm de caída por metro. Compruébala con un nivel, sin tramos hundidos.</li>
<li><b>Retorno.</b> Monta tubo ancho, con caída continua y una rejilla que retenga raíces. Que el agua caiga desde unos centímetros sobre el depósito: así se oxigena.</li>
<li><b>Subida.</b> Conecta bomba, manguera, válvula y colector. Usa abrazaderas en cada unión.</li>
<li><b>Pegado.</b> Si usas PVC, que sea apto para agua potable. Deja curar el adhesivo según la etiqueta y enjuaga todo.</li>
<li><b>Prueba en seco de plantas.</b> Solo con agua, 24 horas. Papel de cocina bajo cada unión delata las fugas.</li>
<li><b>Prueba de apagón.</b> Desenchufa la bomba y mira: toda el agua debe caber en el depósito.</li>
<li><b>Regula.</b> Llena una jarra a la salida de cada canal durante 30 segundos y duplica el volumen: son los L/min. Ajusta hasta igualarlos.</li>
<li><b>Solución y plantas.</b> Añade A, B y pH, espera una hora de circulación, mide y trasplanta plántulas cuya raíz ya asome del cubo.</li></ol>
<h3>El mismo circuito, otros sistemas</h3>
<div class="scroll"><table class="stack"><thead><tr><th>Sistema</th><th>Qué cambias</th><th>Bomba</th></tr></thead><tbody>
<tr><td>NFT</td><td>Canales inclinados</td><td>Continua</td></tr>
<tr><td>Inundación y drenaje</td><td>Bandeja con rebosadero, en vez de canales</td><td>15 min, varias veces al día</td></tr>
<tr><td>Goteo</td><td>Macetas y goteros; exige filtro fino</td><td>Riegos cortos con temporizador</td></tr>
<tr><td>DWC recirculante</td><td>Cubos unidos por tubo ancho</td><td>Continua, más aireador</td></tr></tbody></table></div>
<p>Si es tu primer circuito, considera <b>inundación y drenaje</b>: el sustrato guarda humedad y te perdona un corte de luz. En ese sistema, el rebosadero debe evacuar más agua de la que mete la bomba.</p>
<h3>Los cinco fallos que inundan o matan</h3>
<ul><li><b>Sifón.</b> Si la salida de la manguera queda bajo el agua, al parar la bomba puede vaciar el recipiente. Déjala por encima del nivel o añade una válvula antisifón.</li>
<li><b>Retorno atascado.</b> Las raíces crecen dentro. Revísalo cada semana y deja un rebosadero de emergencia hacia el depósito.</li>
<li><b>Bomba en seco.</b> Se quema en poco tiempo. Pon un interruptor de nivel que la apague.</li>
<li><b>Corte de luz.</b> En NFT, ten una bomba de repuesto y una alarma. Una bomba de 12 V con batería es un buen respaldo.</li>
<li><b>Agua caliente.</b> La bomba también calienta el depósito. Dale sombra y volumen.</li></ul>
<p class="warn"><b>Electricidad.</b> Enchufa la bomba a una toma con diferencial de 30 mA. Desenchúfala antes de meter las manos en el agua. Haz un bucle de goteo en el cable y deja enchufes y temporizador por encima del nivel del agua. Si la instalación necesita cableado fijo, llama a un electricista.</p>
<h3>Automatización mínima</h3>
<pre><code>si nivel < MINIMO:            apagar bomba, alarma
si bomba encendida y sin caudal 30 s: apagar, alarma
si temperatura_agua > 25:     alarma
si no llega señal en 5 min:   alarma desde fuera   # el ESP32 también se cuelga</code></pre>
<p>Que el fallo seguro sea el correcto: en NFT, si el controlador se apaga con agua en el depósito, la bomba debe quedar <b>encendida</b>. Usa el contacto normalmente cerrado del relé, activa el watchdog para que un programa colgado se reinicie, y deja que el interruptor de nivel la corte por su cuenta, sin pasar por el programa.</p>`,
  quiz: [
    ['Una bomba anuncia 800 L/h y 1.5 m de altura máxima. ¿Cuánto da a 1.5 m?', ['800 L/h', '400 L/h', 'Prácticamente nada'], 2, 'La altura máxima es donde el caudal llega a cero. Trabaja bastante por debajo.'],
    ['¿Por qué el retorno es más ancho que la subida?', ['Porque el agua baja sin presión', 'Por estética', 'Para calentar menos el agua'], 0, 'Solo la mueve la gravedad. Si evacúa menos de lo que entra, se desborda.'],
    ['Apagas la bomba y el depósito rebosa. ¿Qué falló?', ['La bomba es pequeña', 'No dejaste hueco para el agua que vuelve', 'La pendiente es escasa'], 1, 'El agua de canales y mangueras baja al depósito. Haz la prueba de apagón antes de poner plantas.']] },
];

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
];
