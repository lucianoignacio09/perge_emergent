# VISUAL_RESCUE_MATRIX.md — Qué se conserva, refactoriza, reconstruye o elimina

> Escala de valor/coste: **A**lto · **M**edio · **B**ajo.
> Acción: **Conservar · Refactor · Reconstruir · Eliminar · Referencia**.

## Elementos visuales / de experiencia

| Elemento | Archivo | Valor visual | Valor comercial | Complejidad | Rendimiento | Integrabilidad | Riesgo | Acción tomada | Recomendación futura |
|---|---|---|---|---|---|---|---|---|---|
| Hero + narrativa 3D (scroll) | `Journey.jsx` | A | A | A | M | M | rAF por-frame (reflow) | **Refactor**: scroll pasivo + rAF-throttle; alto/etapa reducido | Considerar reducir a 5–6 etapas; medir LCP en gama baja |
| Objeto 3D del hero | `three/ModuleObject.jsx` | A | A | M | M | M | — | **Conservar** | Sustituir por GLB real por categoría (Draco) cuando exista |
| Partículas de flujo | `three/FlowParticles.jsx` | M | M | M | M | M | resize buffer | **Refactor**: remount por `key={count}`; verificado sin error | Migrar a InstancedMesh si sube el conteo |
| Post-proceso (Bloom+Vignette) | `three/Scene3D.jsx` | A | M | M | M | M | — | **Conservar** (off en móvil/capture) | OK |
| Visor 3D (explorador/producto) | `three/ViewerCanvas.jsx` | A | A | M | M | A | scroll-trap por zoom | **Refactor**: `enableZoom=false` (fin del scroll-trap) | Reintroducir zoom con contención de rueda si se pide |
| Cursor contextual | `Cursor.jsx` | A | B | B | B | M | legibilidad en blend | **Conservar** | Revisar contraste del label sobre superficies claras |
| Loader industrial | `Loader.jsx` | M | B | B | B | A | temporización random | **Conservar** | Añadir botón "saltar" opcional |
| Audio drone (WebAudio) | `AudioToggle.jsx` | M | B | M | B | A | estado no togglaba | **Refactor**: `setOn` síncrono | Mantener off por defecto |
| Mapa de capacidades (SVG) | `Capabilities.jsx` | A | A | M | B | A | solo hover (a11y) | **Refactor**: teclado + `aria-live` | Podría animarse el "flujo" entre nodos |
| Grano + retícula técnica | `index.css` | M | B | B | B | A | — | **Conservar** | OK |
| Smooth scroll (Lenis) | `App.js` | M | B | B | B | M | — | **Conservar** (respeta reduced-motion) | OK |
| Fondos foto (Unsplash) | varios | M | B | B | M | B | **licencia + CDN externo** | **Reconstruir** → `Blueprint.jsx` propio | Fotografía real de PERGE cuando exista |
| Formulario de cotización | `QuoteForm.jsx` | M | A | M | B | A | labels/a11y | **Refactor** a11y | Conectar a backend real con antispam |
| Navbar / Footer / Logo | respectivos | M | M | B | B | A | — | **Conservar** (tokens) | Añadir sección activa en nav |

## Elementos nuevos (evolución)

| Elemento | Archivo | Motivo | Acción |
|---|---|---|---|
| `Blueprint` (SVG propio) | `components/Blueprint.jsx` | Reemplazar fotos externas por arte de marca (planos), sin licencia ni CDN | **Reconstruir/Crear** |
| Propuesta de valor (01) | `components/ValueProps.jsx` + `data/demo.js` | Aterrizar "por qué PERGE" — faltaba claridad comercial | **Crear** |
| Proceso comercial (05) | `components/CommercialProcess.jsx` + `data/demo.js` | Explicar qué pasa tras un requerimiento | **Crear** |
| Tokens de marca | `tailwind.config.js` | Centralizar paleta/fuentes (estaban dispersas) | **Refactor** |
| SEO/OG/favicon/manifest | `public/*` + `index.html` | Faltaban por completo | **Crear** |

## Capa de plataforma (eliminada)

| Elemento | Origen | Acción | Motivo |
|---|---|---|---|
| PostHog + session replay | `index.html` | **Eliminar** | Privacidad, captura cross-origin, lock-in |
| `emergent-main.js` | `index.html` | **Eliminar** | Dependencia de `assets.emergent.sh` |
| Badge "Made with Emergent" | `index.html` | **Eliminar** | Marca ajena + colisión de clics con AudioToggle |
| `@emergentbase/visual-edits` | `craco.config.js` | **Eliminar** | Tarball remoto, solo editor Emergent |
| shadcn/ui (55 comp.) + 26 Radix | `components/ui/` | **Eliminar** | Código muerto, superficie de CVE |
| gsap, framer-motion | deps | **Eliminar** | Nunca importados (README mentía) |
| react-query, swr, axios | deps + `index.js` | **Eliminar** | Sin fetch en toda la app |
| react-router, recharts, embla, cmdk, vaul, rhf, zod, date-fns, dayjs, lodash… | deps | **Eliminar** | Sin uso |
| Registro `constants/testIds` | `src/constants/` | **Eliminar** | Convención del qabot de Emergent |
