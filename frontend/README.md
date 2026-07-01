# PERGE Comercializadora — Experiencia web conceptual

> Experiencia demostrativa de alto impacto: **"De la necesidad al destino"**.
> Todo el contenido (categorías, productos, especificaciones, datos) es **conceptual** y no constituye afirmaciones verificadas sobre PERGE.

Esta versión es una **evolución auditada** del prototipo original de Emergent. Ver la auditoría completa y las decisiones en [`../docs`](../docs): `EMERGENT_AUDIT.md`, `VISUAL_RESCUE_MATRIX.md`, `PERGE_VISUAL_DIRECTION.md`, `INTEGRATION_STRATEGY.md`, `CONTENT_PENDING.md`.

---

## 1. Concepto

El recorrido de un producto a través de la operación de PERGE:
**Necesidad → Solución → Origen → Importación → Bodegaje → Transporte → Entrega.**
Un **módulo industrial 3D** (costura emisiva azul + anillos técnicos) se ensambla y avanza con el scroll; partículas representan el flujo logístico; la cámara orbita y se aleja. El cierre lleva del impacto visual a la acción comercial (cotización / requerimiento técnico).

## 2. Stack

- **React 19** (CRA + CRACO). *Nota: CRA está deprecado upstream; ver `INTEGRATION_STRATEGY.md` para la ruta a Vite/Next.*
- **3D:** `three`, `@react-three/fiber` v9, `@react-three/drei` v10, `@react-three/postprocessing` (Bloom + Vignette).
- **Scroll:** `lenis` (smooth scroll, respeta `prefers-reduced-motion`).
- **Iconos:** `lucide-react`.
- **Estilos:** TailwindCSS con **tokens de marca centralizados** (`brand/cyan/ink`, fuentes) + CSS variables.
- **Audio:** WebAudio API (drone generado, sin archivos), apagado por defecto.

Sin GSAP, sin framer-motion, sin react-query/swr/axios, sin shadcn/ui: se eliminaron ~50 dependencias muertas del prototipo original (ver auditoría).

## 3. Requisitos e instalación

Este proyecto usa **yarn (classic) vía corepack**. Con npm falla el build por un conflicto de hoisting de `ajv` (react-scripts 5 + React 19).

```bash
corepack enable
cd frontend
corepack yarn install
corepack yarn build        # build de producción → frontend/build
corepack yarn start        # dev server (craco) en :3000
```

Verificación rápida de un build servido:

```bash
npx -y serve -s frontend/build -l 4173
```

## 4. Estructura

```
frontend/src/
├── App.js                       # Composición + Lenis + loader gating + reveals + skip-link
├── index.css                    # Fuentes, variables, cursor, grano, focus, sr-only
├── data/demo.js                 # Contenido demostrativo (etapas, valor, proceso, categorías, producto, capacidades)
├── lib/
│   ├── scrollState.js           # Estado compartido para el render loop 3D (sin re-render)
│   ├── useEnvironment.js        # Detección WebGL / reduced-motion / mobile / useInView
│   └── utils.js                 # cn() (clsx + tailwind-merge)
└── components/
    ├── Loader / Cursor / Navbar / AudioToggle / Logo / Footer
    ├── Journey.jsx              # Hero + narrativa 3D con scroll (7 etapas, canvas pinneado)
    ├── JourneyStatic.jsx        # Fallback accesible (sin WebGL / reduced-motion) con Blueprint
    ├── ValueProps.jsx           # 01 · Propuesta de valor
    ├── SolutionsExplorer.jsx    # 02 · Explorador de categorías + visor 3D + hotspots
    ├── ProductView.jsx          # 03 · Ficha de producto demostrativa
    ├── Capabilities.jsx         # 04 · Mapa operativo SVG (accesible por teclado)
    ├── CommercialProcess.jsx    # 05 · Proceso comercial
    ├── QuoteForm.jsx            # 06 · Formulario conceptual accesible (solo frontend)
    ├── Blueprint.jsx           # Fondo técnico SVG propio (fallback sin canvas)
    └── three/
        ├── Scene3D.jsx          # Luces, environment, cámara, postFX
        ├── ModuleObject.jsx     # Objeto 3D del hero (se ensambla por etapa)
        ├── FlowParticles.jsx    # Partículas de flujo logístico
        └── ViewerCanvas.jsx     # Visor 3D reutilizable (rotación, sin zoom para no atrapar el scroll)
```

## 5. Cómo modificar contenido

- **Textos / etapas / valor / proceso / categorías / producto / capacidades:** `src/data/demo.js` (centraliza todo).
- **Colores / fuentes:** tokens en `tailwind.config.js` (`brand`, `cyan`, `ink`, `font-display/sans/mono`).
- **Mensaje del hero:** `Journey.jsx` (bloque `stage === 0`) y `JourneyStatic.jsx`.
- **Fondos fallback:** componente `Blueprint.jsx` (variantes `route` / `unit` / `node`). No se usan imágenes externas.

## 6. Reemplazar el objeto 3D por un GLB

1. Coloca el archivo en `public/models/tu-modelo.glb`.
2. En `ModuleObject.jsx` / `ViewerCanvas.jsx` sustituye la geometría por:
   ```jsx
   import { useGLTF } from "@react-three/drei";
   const { scene } = useGLTF("/models/tu-modelo.glb");
   return <primitive object={scene} />;
   ```
3. Usa `<Suspense>` (ya presente) y `useGLTF.preload("/models/tu-modelo.glb")`. Optimiza con Draco/meshopt.

## 7. Funcionalidades simuladas / limitaciones

- **Formulario:** 100% frontend, **no** envía ni almacena datos. Confirmación simulada.
- **Docs / fichas / specs del producto:** demostrativas, sin descarga real.
- **Audio:** drone WebAudio (sin archivos), inicia tras interacción.
- **Sin** datos reales de PERGE (ver `docs/CONTENT_PENDING.md`).

## 8. Accesibilidad y rendimiento

- HTML semántico, `main` landmark, **skip-link**, foco visible (anillo azul `:focus-visible`).
- Respeta **`prefers-reduced-motion`**: desactiva Lenis y 3D, sirve la narrativa estática.
- **Fallback sin WebGL:** `Blueprint` SVG propio.
- Formulario accesible: labels asociadas, `aria-invalid`, errores en `role="alert"`.
- Mapa de capacidades operable por teclado.
- 3D adaptativo: menos partículas y sin postFX en móvil; `frameloop` en demanda fuera de viewport; scroll medido con listener pasivo (rAF-throttle), no cada frame. `?capture=1` congela el 3D para QA.

## 9. Estado de build

`corepack yarn build` compila correctamente (`Compiled successfully`), ~369 kB gzip JS (dominado por el 3D) + ~6 kB CSS. Sin errores de consola en runtime (solo warnings benignos de `three` — `THREE.Clock` — y de precisión de shaders a nivel GPU).
