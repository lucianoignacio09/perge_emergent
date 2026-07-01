# EMERGENT_AUDIT.md — Auditoría del prototipo PERGE Comercializadora

> Rama: `audit/opus-visual-evolution` · Fecha: 2026-06-30
> Alcance: auditoría técnica, visual y de producto del prototipo generado con Emergent, previa a la reingeniería.

---

## 0. Resumen ejecutivo

El prototipo generado por Emergent es **considerablemente mejor de lo esperado** para un output automático: el contenido está **centralizado** (`src/data/demo.js`), existen **fallbacks reales** (sin WebGL, reduced-motion, móvil), el 3D es **procedural** (sin GLB de licencia incierta) y el contenido es **honesto** (todo marcado como demostrativo; no inventa clientes, años ni certificaciones). La dirección de arte —industrial, sobria, azul PERGE sobre carbón— es coherente y no cae en el cliché "startup de IA".

Sin embargo, arrastra problemas que impiden considerarlo una base "propia y seria":

| Categoría | Severidad | Resumen |
|---|---|---|
| **Lock-in de plataforma** | 🔴 Alta | PostHog con *session recording* + captura de iframes cross-origin, script `emergent-main.js`, badge "Made with Emergent" y `@emergentbase/visual-edits`. Privacidad + dependencia de un tercero. |
| **Dependencias muertas** | 🔴 Alta | ~50 paquetes instalados sin uso: todo `shadcn/ui` (55 componentes), `gsap`, `framer-motion`, `react-query`, `swr`, `axios`, `react-router`, `recharts`, etc. El README **miente**: dice usar "GSAP ScrollTrigger" pero GSAP no se importa en ninguna parte. |
| **Bugs confirmados** | 🟠 Media | El propio agente de test de Emergent documentó 2: (1) `AudioToggle` no cambia de estado (setOn tras `await`); (2) error THREE.js "Resizing buffer attributes is not supported" al cruzar el breakpoint móvil. |
| **Rendimiento** | 🟠 Media | `Journey.jsx` corre un `requestAnimationFrame` **permanente** que llama `getBoundingClientRect()` **cada frame** (reflow forzado) toda la vida de la página. Bundle JS de **375 kB gzip**. |
| **Accesibilidad** | 🟠 Media | Labels de formulario no asociadas, errores sin `role="alert"`, mapa de Capacidades solo navegable con hover (ni teclado ni táctil), `<html lang="en">` con contenido en español. |
| **Assets externos** | 🟠 Media | Fondos/fallbacks hotlinkean fotos de **Unsplash** en runtime (licencia comercial incierta + dependencia de CDN ajeno). |
| **SEO / meta** | 🟡 Baja | Sin favicon, sin Open Graph, sin Twitter card, sin manifest; fuente `Inter` precargada y nunca usada. |
| **Backend** | 🟡 Baja | FastAPI+MongoDB boilerplate ("Hello World" / status check), **no conectado** al frontend, exige `MONGO_URL` al importar (crash si falta) y depende de `emergentintegrations` (paquete no público). |

**Veredicto:** conservar el concepto y la dirección de arte; reconstruir la capa de plataforma (des-Emergent), adelgazar radicalmente las dependencias, corregir los bugs y las brechas de a11y/perf, e internalizar los assets. No requiere rehacer desde cero.

---

## 1. Stack

| Capa | Tecnología | Notas |
|---|---|---|
| Framework | **React 19.0.0** | SPA. |
| Build | **CRA (react-scripts 5) + CRACO 7** | Alias `@ → src`. `craco.config.js` inyecta `@emergentbase/visual-edits` en dev y un "health-check plugin" opcional. CRA está **deprecado** upstream. |
| Runtime | Navegador (client-only) | Sin SSR. |
| Rutas | *ninguna* | `react-router-dom@7` instalado pero **no** se usa (una sola página con scroll). |
| Estilos | **TailwindCSS 3.4** + CSS variables | Preset shadcn (new-york). Colores de marca como *arbitrary values* (`bg-[#005ce6]`) dispersos. |
| Estado | React local (`useState`) + objeto mutable `scrollState` | Sin store global. `scrollState` se lee dentro del render-loop de R3F sin re-render (patrón correcto). |
| Animación | **Lenis** (smooth scroll) + CSS + `requestAnimationFrame` manual | `gsap` y `framer-motion` instalados pero **sin importar**. |
| 3D | **three 0.185** · `@react-three/fiber` 9 · `@react-three/drei` 10 · `@react-three/postprocessing` 3 (Bloom + Vignette) | Geometría 100% procedural, sin GLB/GLTF. |
| Iconos | **lucide-react** | En uso. |
| Datos | `@tanstack/react-query` + `swr` + `axios` | Los tres instalados; **ninguno hace fetch**. `QueryClientProvider` envuelve la app sin propósito. |
| Formularios | `react-hook-form` + `zod` | Instalados pero el formulario real usa `useState` a mano. |
| Analítica | **PostHog** (inyectado en `index.html`) | Con *session replay* y captura de iframes cross-origin. API key hardcodeada. |
| Backend | FastAPI 0.110 + Motor/MongoDB 3.3 | Boilerplate desacoplado. |

### Dependencias — clasificación

**En uso real (conservar):** `react`, `react-dom`, `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge` (util `cn`, aunque `cn` solo lo usaba `ui/`).

**Muertas / innecesarias (eliminar):** los **26 paquetes `@radix-ui/*`**, `@hookform/resolvers`, `react-hook-form`, `zod`, `@tanstack/react-query`, `swr`, `axios`, `gsap`, `framer-motion`, `react-router-dom`, `recharts`, `embla-carousel-react`, `cmdk`, `vaul`, `date-fns`, `dayjs`, `lodash` (+`@types/lodash`), `input-otp`, `react-day-picker`, `react-resizable-panels`, `next-themes`, `sonner`, `class-variance-authority`, `cra-template`, `tailwindcss-animate` (solo lo usaba shadcn).

**Riesgosas / lock-in (eliminar):** `@emergentbase/visual-edits` (tarball remoto `assets.emergent.sh`), script `emergent-main.js`, snippet PostHog, badge Emergent. Backend: `emergentintegrations==0.2.0` (no publicado en PyPI público).

**Obsoletas:** `react-scripts` (CRA sin mantenimiento activo). `lodash@4.18.1` (versión inexistente/typo — la última es 4.17.x; probablemente resuelto por el registro a 4.17, pero es señal de package.json no verificado a mano).

### Bundle (según `build_log.txt`)
- `main.js`: **375.25 kB gzip** — dominado por three + drei + postprocessing.
- `main.css`: 11.65 kB gzip.
- Build CRA "Compiled successfully" en ~80 s.

---

## 2. Arquitectura

```
frontend/src/
├── App.js                     # Composición, Lenis, gating del loader, reveals (IntersectionObserver)
├── index.js                   # Root + QueryClientProvider (innecesario)
├── index.css                  # Fuentes (@import), variables, cursor, grano, keyframes
├── data/demo.js               # ✅ Contenido centralizado (etapas, categorías, producto, capacidades)
├── lib/
│   ├── scrollState.js         # Estado mutable compartido para el loop 3D (sin re-render) ✅
│   ├── useEnvironment.js       # useCapabilities (webgl/reducedMotion/mobile) + useInView ✅
│   └── utils.js               # cn() (clsx + tailwind-merge) — solo lo usaba ui/
├── constants/testIds/         # Registro de data-testid del agente qabot de Emergent
├── hooks/use-toast.js         # Solo para shadcn (sin uso)
└── components/
    ├── Loader / Cursor / Navbar / AudioToggle / Logo / Footer
    ├── Journey.jsx            # Hero + narrativa 3D con scroll (7 etapas, canvas pinneado)
    ├── JourneyStatic.jsx      # Fallback accesible (sin WebGL / reduced-motion)
    ├── SolutionsExplorer.jsx  # Explorador de categorías + visor 3D + hotspots
    ├── ProductView.jsx        # Ficha de producto demostrativa
    ├── Capabilities.jsx       # Mapa operativo SVG interconectado
    ├── QuoteForm.jsx          # Formulario conceptual (solo frontend)
    ├── three/Scene3D.jsx      # Luces, Environment (Lightformers), Rig de cámara, postFX
    ├── three/ModuleObject.jsx # Objeto del hero (se "ensambla" por etapa)
    ├── three/FlowParticles.jsx# Partículas de flujo logístico
    └── three/ViewerCanvas.jsx # Visor 3D reutilizable (explorador + producto)
    └── ui/  (55 componentes shadcn — NO USADOS)
```

**Fortalezas arquitectónicas**
- Separación contenido/presentación real (`data/demo.js`).
- Detección de capacidades y degradación (`useCapabilities`, `useInView`).
- `scrollState` como canal de comunicación fuera de React para el loop de render (evita re-renders por frame). Patrón correcto.
- Componentes 3D aislados y reutilizables (`ViewerCanvas`).

**Debilidades arquitectónicas**
- **Provider innecesario** (`react-query`) en el árbol.
- **`ui/` (shadcn) muerto** que arrastra ~26 deps de Radix.
- Colores/tokens **no centralizados** en Tailwind (arbitrary values repetidos).
- Copias de fondo/fallbacks **hardcodeadas** a URLs de Unsplash en 3 componentes.
- `Journey.jsx` mezcla medición de scroll (rAF con reflow) con presentación.

---

## 3. Calidad del código

- **Tipado:** JavaScript sin TypeScript. Sin `any` porque no hay tipos; pero tampoco garantías. Migrar a TS es recomendable a futuro (no en este pase).
- **Legibilidad / nombres:** buenos. Comentarios útiles en `three/*`, `scrollState`, `useEnvironment`.
- **Cohesión / reutilización:** alta en 3D; media en secciones (mucho JSX inline con clases repetidas).
- **Efectos y limpieza:** en general **correcta** (`cancelAnimationFrame`, `lenis.destroy()`, `obs.disconnect()`, cierre de `AudioContext`). ✅
- **Bug de efecto (perf):** `Journey.jsx` — el `useEffect` monta un `rAF` que llama `getBoundingClientRect()` cada frame **sin gating por visibilidad** → reflow forzado permanente. (Confirmado por el propio informe de test.)
- **Bug de estado:** `AudioToggle.toggle()` — `setOn(true)` ocurre **después** de `await ctx.resume()`; si el navegador bloquea el audio, el label nunca cambia.
- **Bug 3D:** `FlowParticles` cambia `count` según `caps.mobile`; al cruzar el breakpoint, THREE intenta redimensionar un `BufferAttribute` (no soportado). Mitigado parcialmente con `key={count}`; requiere verificación.
- **Manejo de errores:** el formulario valida nombre/correo/descripción en cliente (correcto para demo). `AudioToggle` y `detectWebGL` usan try/catch. Sin *error boundaries* de React.
- **Hardcodes:** URLs de Unsplash; coordenadas del footer (`33.5969° S / 70.6990° W`, Santiago) presentadas como dato — inofensivo pero decorativo.
- **Deuda técnica principal:** dependencias muertas + capa Emergent + falta de tokens.

---

## 4. Assets

| Tipo | Estado |
|---|---|
| Modelos 3D (GLB/GLTF) | **Ninguno** — geometría procedural. ✅ (sin peso ni licencia) |
| Imágenes | **Externas (Unsplash hotlink)** en `Journey` (fallback), `JourneyStatic`, `SolutionsExplorer`, `ProductView`, y en `design_guidelines.json`. Licencia comercial incierta + dependencia de CDN. 🔴 |
| Texturas / HDRI | Ninguna (Environment con `Lightformer` procedural). ✅ |
| Fuentes | `Cabinet Grotesk` (Fontshare) + `IBM Plex Sans` + `JetBrains Mono` (Google) vía `@import` en CSS (render-blocking). `Inter` **precargada en HTML y nunca usada**. |
| SVG | Logo (inline, nítido) + grano (data-URI) + mapa de Capacidades (inline). ✅ |
| Favicon / OG / manifest | **Ausentes.** |
| Audio | Generado por WebAudio (sin archivos). ✅ |

---

## 5. Funcionalidad — real vs. simulado

| Elemento | Estado |
|---|---|
| Narrativa 3D (Journey) | **Real** (procedural, scroll-driven). |
| Visor 3D (explorador/producto) | **Real** (OrbitControls). |
| Selector de variantes / categorías | **Real** (cambia color/acento del 3D). |
| Hotspots del explorador | **Real** (toggle de etiqueta). |
| Mapa de Capacidades | **Real** (hover desktop / lista móvil). |
| Formulario de cotización | **Simulado** — 100% frontend, **no** envía ni almacena. Confirmación falsa. (Declarado explícitamente en la UI.) |
| Documentos / fichas del producto | **Simulados** — no hay descarga. |
| Audio ambiental | **Real** (WebAudio), off por defecto. |
| Backend FastAPI/Mongo | **Real pero desacoplado** — endpoints `GET/POST /api/status` tipo "Hello World". No lo consume el frontend. |
| Analítica PostHog | **Real y activa** — captura sesiones. Dependencia Emergent. |

**Dependencias de Emergent/servicios externos:** `emergent-main.js`, PostHog, badge, `@emergentbase/visual-edits`, `emergentintegrations` (backend), fuentes y fotos de CDNs externos. Ninguna variable de entorno en el frontend (`REACT_APP_*` no se usa) — bueno para portabilidad.

---

## 6. Auditoría visual y de producto (por sección)

**Loader** — *Funciona.* Contador mono + retícula: on-brand, industrial. Riesgo: temporización aleatoria (`Math.random`) puede sentirse lenta (~2–3 s). Mantener, permitir *skip*/reduced-motion.

**Navbar** — *Funciona.* Sobria, mono, blur al hacer scroll. Falta: no marca la sección activa; los enlaces usan `document.querySelector` + `scrollIntoView` (ok). Mantener.

**Hero / Journey** — *El punto más fuerte.* Comunica "productos + logística conectados" con un objeto que se ensambla. Problemas: **800vh** de scroll pinneado (8×100vh) es largísimo; el rAF con reflow; en móvil cae a estático (bien). Mantener con refactor.

**SolutionsExplorer** — *Funciona.* Buena densidad (lista + visor + specs). Problemas: el `OrbitControls` con **zoom** atrapa el scroll de la página (scroll-trap); hotspots en `%` pueden desalinear. Refactor.

**ProductView** — *Funciona.* "Ficha viva" con variantes/specs/docs. Mismo scroll-trap del visor. Buen honestidad ("RENDER DEMOSTRATIVO"). Refactor menor.

**Capabilities** — *Concepto bueno, ejecución con deuda.* Mapa SVG elegante pero **solo hover** (inaccesible por teclado/táctil; en móvil cambia a lista, invisible para lector de pantalla en desktop). Reconstruir interacción (focus/teclado).

**QuoteForm** — *Funciona como demo.* Honesto (avisa que no hay backend). Problemas a11y: labels no asociadas, error sin `role="alert"`. Refactor a11y.

**Footer** — *Funciona.* Sobrio; coordenadas decorativas. Mantener.

**Elementos globales**
- **Cursor contextual**: bonito, gated a puntero fino, `mix-blend-difference`. Puede reducir legibilidad del label sobre ciertos fondos. Mantener con matices.
- **AudioToggle**: buena idea, **bug de estado** + colisión histórica con el badge. Mantener con fix (o degradar a opcional).
- **Grano + retícula técnica**: refuerzan la marca, coste bajo. Mantener.

**Lo que se ve genérico / a mejorar comercialmente**
- Falta una **propuesta de valor explícita** (por qué PERGE y no un importador cualquiera): el relato es abstracto ("necesidad→destino") pero no aterriza beneficios concretos.
- Falta un **proceso comercial** claro (qué pasa tras enviar el requerimiento).

---

## 7. Evaluación de animaciones y 3D (ver `VISUAL_RESCUE_MATRIX.md` para la tabla completa)

Resumen de decisiones:
- **Módulo 3D del hero (`ModuleObject`)** — *Mantener con refactor*. Alto valor visual/comercial, coste GPU medio; procedural (sin assets). Gating por visibilidad ya presente.
- **FlowParticles** — *Mantener con refactor* (arreglar el bug de resize; escalar por dispositivo).
- **PostFX (Bloom+Vignette)** — *Mantener* (ya desactivado en móvil/capture).
- **ViewerCanvas** — *Mantener con refactor* (quitar zoom para evitar scroll-trap).
- **Cursor contextual** — *Mantener*.
- **Audio drone** — *Mantener con fix* (bug de estado).
- **Grano/retícula** — *Mantener*.
- **Fondos Unsplash** — *Reconstruir* como blueprint SVG propio (sin dependencia externa).
- **Smooth scroll (Lenis)** — *Mantener* (ya respeta reduced-motion).

Ningún efecto es "3D decorativo sin relación con el negocio": el objeto representa un producto/módulo y las partículas el flujo logístico. Se justifican.

---

## 8. Estado de build / responsive / performance / a11y (antes de la reingeniería)

- **Build:** ✅ compila (según `build_log.txt`). Bundle pesado (375 kB gzip JS).
- **Responsive:** móvil degrada a estático (bien); bug de resize desktop↔móvil (THREE). Hotspots en `%` frágiles.
- **Performance:** rAF con reflow permanente; bundle inflado por deps muertas; fuentes por `@import`.
- **Accesibilidad:** parcial. Bien: reduced-motion, fallback sin WebGL, botones reales, foco azul. Mal: `lang="en"`, labels no asociadas, mapa solo-hover, errores sin `aria-live`.
- **SEO:** título+descripción presentes; sin OG/Twitter/favicon/manifest.

---

## 9. Riesgos

1. **Privacidad/legal:** PostHog session-replay + captura cross-origin activos sin aviso de consentimiento. **Eliminar.**
2. **Lock-in:** dependencias de `assets.emergent.sh` (visual-edits, main.js) y `emergentintegrations`. **Eliminar.**
3. **Licencia de imágenes:** hotlink a Unsplash para uso comercial. **Internalizar.**
4. **Mantenibilidad:** ~50 deps muertas amplían superficie de CVE y peso. **Podar.**
5. **CRA deprecado:** riesgo a mediano plazo. **Recomendado** migrar a Vite/Next (documentado, no en este pase).

Ver acciones concretas y su ejecución en `VISUAL_RESCUE_MATRIX.md`, la nueva dirección en `PERGE_VISUAL_DIRECTION.md`, la ruta de integración en `INTEGRATION_STRATEGY.md` y el contenido real pendiente en `CONTENT_PENDING.md`.
