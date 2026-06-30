# PERGE Comercializadora — Experiencia web conceptual

> Experiencia demostrativa de alto impacto: **“De la necesidad al destino”**.
> Todo el contenido (categorías, productos, especificaciones, datos) es **conceptual** y no constituye afirmaciones verificadas sobre PERGE.

---

## 1. Concepto creativo

La web representa el recorrido de un producto a través de la operación de PERGE Comercializadora:
**Necesidad → Solución → Origen → Importación → Bodegaje → Transporte → Entrega.**

Un **módulo industrial 3D** (con costura emisiva azul y anillos técnicos orbitando) actúa como el "producto" que se ensambla y avanza mientras el usuario hace scroll. Partículas representan el flujo logístico; la cámara orbita y se aleja a medida que avanza el relato. El cierre lleva del impacto visual a la acción comercial (cotización / requerimiento técnico).

## 2. Decisiones de diseño

- **Dirección artística:** industrial, sobria, técnica. Fondo carbón `#0A0A0A`, superficies grafito, retículas técnicas y grano sutil.
- **Acento de marca:** azul PERGE `#005CE6` (derivado del logo) + cian técnico `#00E6FF` para datos/estados. Sin gradientes púrpura.
- **Tipografía:** `Cabinet Grotesk` (display), `IBM Plex Sans` (texto), `JetBrains Mono` (datos, códigos, coordenadas, etiquetas).
- **Layout:** asimétrico, alineado a la izquierda, mucho espacio, ritmo editorial; rejillas tipo "data-dense" con bordes de 1px.
- **Microinteracciones:** cursor contextual, botones con hover de borde azul, subrayados animados, reveals en scroll, HUD con coordenadas.

## 3. Tecnologías utilizadas

- **React 19** (CRA + CRACO).
- **3D:** `three`, `@react-three/fiber` v9, `@react-three/drei` v10, `@react-three/postprocessing` (Bloom + Vignette).
- **Animación / scroll:** `gsap` y **`lenis`** (smooth scroll).
- **Iconos:** `lucide-react`.
- **Estilos:** TailwindCSS + CSS variables.
- **Audio:** WebAudio API (drone industrial generado, sin archivos), apagado por defecto.

## 4. Dependencias agregadas

```
three  @react-three/fiber  @react-three/drei  @react-three/postprocessing  gsap  lenis
```

## 5. Archivos principales

```
frontend/src/
├── App.js                       # Composición + Lenis + loader gating + reveals
├── index.css                    # Fuentes, variables, cursor, grano, utilidades
├── data/demo.js                 # Contenido demostrativo (etapas, categorías, producto, capacidades)
├── lib/
│   ├── scrollState.js           # Estado compartido para el render loop 3D (sin re-render)
│   └── useEnvironment.js        # Detección WebGL / reduced-motion / mobile / useInView
└── components/
    ├── Loader.jsx               # Carga industrial (contador mono)
    ├── Cursor.jsx               # Cursor contextual (desactivado en táctil)
    ├── Navbar.jsx / AudioToggle.jsx / Logo.jsx / Footer.jsx
    ├── Journey.jsx              # Narrativa 3D con scroll (7 etapas, canvas pinneado)
    ├── JourneyStatic.jsx        # Fallback accesible / sin WebGL / reduced-motion
    ├── SolutionsExplorer.jsx    # Explorador de categorías + visor 3D + hotspots
    ├── ProductView.jsx          # Ficha de producto demostrativa (3D, specs, variantes, docs)
    ├── Capabilities.jsx         # Mapa operativo interconectado (SVG)
    ├── QuoteForm.jsx            # Formulario conceptual (solo frontend)
    └── three/
        ├── Scene3D.jsx          # Luces, environment (Lightformers), cámara, postFX
        ├── ModuleObject.jsx     # Objeto 3D principal (se ensambla por etapa)
        ├── FlowParticles.jsx    # Partículas de flujo logístico
        └── ViewerCanvas.jsx     # Visor 3D reutilizable (explorador + producto)
```

## 6. Cómo modificar contenido

- **Textos / etapas / categorías / producto / capacidades:** edita **`src/data/demo.js`** (centraliza todo el contenido).
- **Mensaje del hero:** `src/components/Journey.jsx` (bloque `stage === 0`) y `JourneyStatic.jsx`.
- **Colores / fuentes:** variables CSS en `src/index.css` (`--brand`, `--cyan`, etc.).
- **Imágenes de fallback:** URLs dentro de `JourneyStatic.jsx`, `SolutionsExplorer.jsx`, `ProductView.jsx`.

## 7. Cómo reemplazar el objeto 3D

1. **Geometría procedural actual:** `src/components/three/ModuleObject.jsx` (módulo del hero) y `ViewerCanvas.jsx` (unidad del explorador/producto).
2. **Para usar un modelo GLB/GLTF:**
   - Coloca el archivo en `frontend/public/models/tu-modelo.glb`.
   - Sustituye el contenido del `group` por:
     ```jsx
     import { useGLTF } from "@react-three/drei";
     const { scene } = useGLTF("/models/tu-modelo.glb");
     return <primitive object={scene} />;
     ```
   - Envuelve el render en `<Suspense>` (ya disponible) y usa `useGLTF.preload(...)`.

## 8. Funcionalidades simuladas / limitaciones

- **Formulario:** 100% frontend. **NO** envía ni almacena datos (no hay backend conectado). Muestra una confirmación simulada.
- **Documentación, fichas y especificaciones del producto:** demostrativas, sin descarga real.
- **Audio:** drone generado por WebAudio (no archivos), inicia solo tras interacción del usuario.
- **Sin** datos reales de PERGE: no se inventan años, clientes, certificaciones ni proveedores.

## 9. Accesibilidad y rendimiento

- HTML semántico, jerarquía de encabezados, foco visible (anillo azul), botones reales.
- Respeta **`prefers-reduced-motion`**: desactiva smooth scroll y 3D, renderiza `JourneyStatic` (alternativa textual completa).
- **Fallback WebGL:** si WebGL no está disponible, se muestra la narrativa estática con imágenes.
- 3D adaptativo: menos partículas y sin post-procesado en móvil; canvas montado tras la carga; `frameloop` en demanda fuera del viewport; limpieza de recursos.
- Modo `?capture=1`: congela el 3D para capturas/QA.

## 10. Resultados de lint / build

- `yarn build` → ver `/tmp/build.log` (compila correctamente; warnings menores de deprecación de webpack ajenos al código).
- Sin errores de consola en runtime (solo warnings de three.js Clock provenientes de un script externo del entorno).

## 11. Recomendaciones para una versión productiva

1. Conectar el formulario a un backend real (FastAPI + almacenamiento) con validación y antispam.
2. Reemplazar geometrías procedurales por **modelos GLB optimizados** (Draco/meshopt) por categoría real.
3. Migrar a **Next.js + TypeScript** para SSR/SEO y tipado estricto, si se requiere escalar.
4. CMS para catálogo (categorías, variantes, fichas, documentos descargables).
5. Métricas de performance (LCP/INP), pruebas en gama baja y CDN para texturas/HDRIs.
6. i18n si se necesita inglés, y un sistema de tracking real para "De la necesidad al destino".
