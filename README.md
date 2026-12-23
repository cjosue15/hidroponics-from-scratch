# Hidroponía desde cero

Curso interactivo con laboratorio virtual. Hecho con Vite y JavaScript, sin framework.

- **Instalar:** `npm install`
- **Desarrollar:** `npm run dev` y abre http://localhost:4173
- **Compilar:** `npm run build` genera `dist/`; `npm run preview` la sirve
- **Probar el modelo:** `npm test`
- **Publicar:** es un sitio estático; sube `dist/` a GitHub Pages, Netlify, Cloudflare Pages o similar

| Archivo | Contenido |
|---|---|
| `src/sim.js` | Motor de simulación, sin DOM. Se puede usar desde Node |
| `src/misiones.js` | Misiones: situación inicial, objetivo y pista |
| `src/curso.js` | Texto de las lecciones, cuestionarios y fuentes |
| `src/widgets.js` | Experimento de cada lección |
| `src/circuito.js` | Hidráulica del circuito con bomba, sin DOM |
| `src/taller.js` | Taller interactivo del circuito |
| `src/dibujo.js` | Planta, tanque, esquemas y gráficas en SVG |
| `src/app.js` | Navegación, progreso y laboratorio |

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
son aproximaciones calibradas a órdenes de magnitud publicados. No modela nutrientes
individuales, plagas ni las raíces aéreas del método Kratky.
