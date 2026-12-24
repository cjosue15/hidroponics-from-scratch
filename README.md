# Hidroponía desde cero

Curso interactivo con laboratorio virtual. Páginas estáticas con Astro, lecciones en MDX y partes interactivas en Svelte.

- **Instalar:** `pnpm install`
- **Desarrollar:** `pnpm dev` y abre http://localhost:4173
- **Compilar:** `pnpm build` genera `dist/`; `pnpm preview` la sirve
- **Probar el modelo:** `pnpm test`
- **Publicar:** es un sitio estático; sube `dist/` a GitHub Pages, Netlify, Cloudflare Pages o similar. Si va en una subcarpeta, compila con `BASE_PATH=/mi-repo pnpm build`

| Archivo | Contenido |
|---|---|
| `src/content/lecciones/*.mdx` | Texto, datos y cuestionario de cada lección |
| `src/content/cultivos/*.mdx` | Ficha de cada hortaliza: datos, etapas, casos y fuentes |
| `src/content.config.js` | Campos obligatorios de lecciones y fichas; si falta uno, la compilación avisa |
| `src/datos.js` | Minerales, sistemas, materiales y fuentes |
| `src/components/experimentos/` | Experimento de cada lección |
| `src/components/Laboratorio.svelte` | Laboratorio |
| `src/pages/` | Rutas del sitio |
| `src/progreso.svelte.js` | Progreso guardado en el navegador |
| `src/nutricion.js` | Recetas, sales y cuentas de fertilizante, sin DOM |
| `src/components/Calculadora.svelte` | Calculadora de nutrientes |
| `src/plagas.js` | Plagas, enfermedades y casos para investigar, sin DOM |
| `src/siembra.js` | Plántulas y nivel del agua en un tubo NFT, sin DOM |
| `src/riego.js` | Riego y drenaje del balde con sustrato, sin DOM |
| `src/clima.js` | Calor y humedad de un invernadero ventilado, sin DOM |
| `src/poscosecha.js` | Duración de lo cosechado según cómo se guarda, sin DOM |
| `src/sim.js` | Motor de simulación, sin DOM. Se puede usar desde Node |
| `src/misiones.js` | Misiones: situación inicial, objetivo y pista |
| `src/circuito.js` | Hidráulica del circuito con bomba, sin DOM |
| `src/dibujo.js`, `src/taller.js` | Planta, tanque, esquemas, gráficas y circuito en SVG |

## Añade una lección

Crea `src/content/lecciones/mi-leccion.mdx` copiando la cabecera de otra. El nombre del archivo es su dirección y su clave de progreso: no lo cambies después. `orden` decide su posición, y `correcta` cuenta desde 0.

Además de Markdown puedes usar `<Aviso>texto</Aviso>` y `<Pasos><Paso titulo="…">texto</Paso></Pasos>`, con cada `Paso` en su propia línea.

## Añade una ficha de cultivo

Copia `src/content/cultivos/pepino-japones.mdx` y cambia los datos. `receta` es una clave de `RECETAS` en `src/nutricion.js`: si el cultivo no tiene la suya, añádela ahí. Cada etapa puede llevar un dibujo: `guia` para plantas con hilo (`pepino` o `tomate`) o `roseta` para las de hoja.

## Escribe tu propio controlador

```js
// controlador.js, en la raíz del proyecto: node controlador.js
import S from './src/sim.js';
const s = S.create({ water: 'dura', ec: 1.6, mass: 60 });
for (let h = 0; h < 24 * 14; h++) {
  if (h % 4 === 0 && S.ph(s) > 6.1) S.addAcid(s, 3);
  if (s.W < s.cap * 0.9) S.addWater(s, 5);
  S.step(s);
}
console.log(S.ph(s), S.ec(s), s.mass, s.health);
```

## Límites del modelo

El pH sale de un balance de bicarbonato, fosfato y CO₂. El crecimiento, el consumo y los daños
son aproximaciones calibradas a órdenes de magnitud publicados. Sigue N, P, K, Ca, Mg y Fe por
separado, con umbrales didácticos y competencia del potasio con el calcio y el magnesio. No modela otros
micronutrientes, toxicidad por exceso, plagas ni las raíces aéreas del método Kratky.
