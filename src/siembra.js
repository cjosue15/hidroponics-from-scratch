// Siembra y trasplante: plántulas para decidir y corte de un tubo NFT de 3 pulgadas. Sin DOM. Medidas en mm.
export const TUBO = 75, CANASTILLA = 50;       // diámetro interior y alto aproximados: mide los tuyos
export const HUECO = TUBO - CANASTILLA;        // de la base de la canastilla al fondo del tubo
const RAIZ_LARGA = 50, AGUA_FINA = 12;         // umbrales didácticos

// raiz: lo que asoma bajo la canastilla. agua: profundidad en el centro del tubo.
export function contacto(raiz, agua) {
  if (agua > HUECO) return { id: 'empapada', titulo: 'La esponja está empapada', texto: 'El agua llega a la canastilla y el cuello no se seca nunca. Se llena de algas y puede pudrirse. Baja el nivel.' };
  if (raiz + agua < HUECO) return { id: 'seca', titulo: 'La raíz no llega', texto: `Le faltan ${((HUECO - raiz - agua) / 10).toFixed(1)} cm para tocar el agua. La planta se seca aunque la bomba funcione.` };
  if (raiz >= RAIZ_LARGA && agua > AGUA_FINA) return { id: 'honda', titulo: 'Demasiada agua para esta raíz', texto: 'Ya toca el fondo y casi toda queda sumergida. Baja el nivel para que la parte de arriba respire.' };
  return { id: 'bien', titulo: 'Bien colocada', texto: raiz < RAIZ_LARGA ? 'La punta toca el agua y el resto respira. Mira cada día si ha crecido para ir bajando el nivel.' : 'Una lámina fina moja la raíz del fondo y la de arriba toma oxígeno del aire.' };
}

export const DECISIONES = ['Trasplantar', 'Esperar', 'Descartar'];
// dibujo: { hojas verdaderas, tallo y raiz en px, estado }
export const PLANTULAS = [
  { texto: 'Lechuga, día 6. Dos hojitas redondas y ninguna raíz por debajo de la esponja.', dibujo: { hojas: 0, tallo: 16, raiz: 0 }, correcta: 1, porque: 'Esas dos hojitas son los cotiledones, que ya venían en la semilla. Espera a las hojas verdaderas y a la raíz.' },
  { texto: 'Lechuga, día 16. Tres hojas verdaderas y raíz blanca que asoma casi 3 cm bajo la canastilla.', dibujo: { hojas: 3, tallo: 12, raiz: 62 }, correcta: 0, porque: 'Tiene hojas para crecer y raíz para llegar al agua. Pásala con la esponja entera.' },
  { texto: 'Lechuga, día 10. Tallo de 6 cm, fino y tumbado, con dos hojas pálidas. Estaba lejos de la ventana.', dibujo: { hojas: 1, tallo: 50, raiz: 14, estado: 'estirada' }, correcta: 2, porque: 'Se estiró buscando luz y no vuelve a acortarse. Resembrar cuesta unos días; cuidar una planta débil, semanas.' },
  { texto: 'Lechuga, día 15. Tres hojas verdaderas, pero la raíz apenas asoma por la esponja.', dibujo: { hojas: 3, tallo: 12, raiz: 6 }, correcta: 1, porque: 'Por arriba está lista; por abajo, no. En el tubo se quedaría colgando sobre el agua. Déjala en la bandeja de espera.' },
  { texto: 'Lechuga, día 8. Tallo marrón y fino como un hilo justo sobre la esponja. Está caída.', dibujo: { hojas: 1, tallo: 22, raiz: 8, estado: 'podrida' }, correcta: 2, porque: 'Es la caída de plántulas: el cuello se pudre y no se recupera. Tira también la esponja y riega menos las demás.' },
  { texto: 'Lechuga, día 17. Tres hojas, raíz blanca de 3 cm y una capa verde sobre la esponja.', dibujo: { hojas: 3, tallo: 12, raiz: 66, estado: 'algas' }, correcta: 0, porque: 'La capa verde son algas: luz sobre algo húmedo. No impide el trasplante. Tapa la esponja y no la tengas empapada.' },
];

// Germinación. hondo: mm bajo la superficie. asoma: días hasta que sale el tallo. limite: días antes de resembrar (propuesta del curso)
export const SEMILLAS = {
  lechuga: { nombre: 'Lechuga', hondo: 0, asoma: [2, 4], limite: 7, temp: '18 a 22 °C', siembra: 'Déjala encima, sin tapar: necesita algo de luz.' },
  cherry: { nombre: 'Cherry', hondo: 10, asoma: [5, 10], limite: 14, temp: '24 a 27 °C', siembra: 'Húndela 1 cm y cierra el hueco.' },
  pepino: { nombre: 'Pepino', hondo: 15, asoma: [3, 4], limite: 7, temp: '24 a 29 °C', siembra: 'Húndela de 1 a 2 cm, una por esponja.' },
};
export const FASES = [
  { nombre: 'Seca', cuando: () => 'Antes de mojarla', pasa: 'Está viva, pero en pausa. Dentro lleva una planta diminuta y comida para los primeros días.', haces: s => s.siembra },
  { nombre: 'Hinchada', cuando: () => 'Primeras horas', pasa: 'Absorbe agua, se ablanda y despierta. Desde aquí necesita aire: encharcada, se ahoga.', haces: s => `Tapa la bandeja y mantenla a ${s.temp}.` },
  { nombre: 'Brota', cuando: () => 'Poco antes de asomar', pasa: 'La primera raíz rompe la cáscara y baja. Por fuera casi no se nota.', haces: () => 'No escarbes para mirar: la raíz se parte con nada. Vigila que la esponja siga húmeda.' },
  { nombre: 'Asoma', cuando: s => `Entre ${s.asoma[0]} y ${s.asoma[1]} días`, pasa: 'El tallo sale doblado, como un gancho, y así protege las hojas.', haces: () => 'Destapa y da luz el mismo día. Si esperas, se estira.' },
  { nombre: 'Abre', cuando: () => 'Uno o varios días después', pasa: 'El tallo se endereza y abre los cotiledones. Ya puede alimentarse de la luz.', haces: () => 'Sigue con agua sola hasta la primera hoja verdadera. Si la cáscara queda pegada, humedécela y espera.' },
];
