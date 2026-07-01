# PERGE_VISUAL_DIRECTION.md — Sistema y dirección visual

> Archetipo: **Swiss / alto contraste + Industrial Premium**. Tema oscuro.
> Mood: industrial, técnico, preciso, robusto, sobrio, internacional, confiable.

---

## 1. Concepto

**"De la necesidad al destino."** La interfaz es un *sistema de control* de una operación real: retículas técnicas, coordenadas, códigos monoespaciados, nodos conectados y un objeto/módulo que se ensambla y viaja. La creatividad está subordinada a claridad, marca y conversión. No es una landing SaaS ni una estética "startup de IA".

Metáforas válidas: ingeniería, logística, planos (blueprints), interfaces de control, trazabilidad, redes de abastecimiento, sistemas modulares. A evitar: crypto, videojuego, dashboard genérico, plantilla Webflow/Shopify, gradientes púrpura, esquinas muy redondeadas.

## 2. Paleta (tokens en `tailwind.config.js`)

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#0A0A0A` | Fondo base |
| `ink-1` | `#121212` | Superficie 1 |
| `ink-2` | `#1A1A1A` | Superficie 2 (hover) |
| `ink-3` | `#242424` | Superficie 3 |
| `brand` | `#005CE6` | Azul PERGE — acción, acento, foco |
| `brand-hover` | `#004BBF` | Estado hover del azul |
| `brand-soft` | `rgba(0,92,230,.15)` | Relleno suave / activo |
| `cyan` | `#00E6FF` | Acento técnico (datos, estados) |
| Texto | `#FFFFFF` / `neutral-400` / `neutral-500/600` | Primario / secundario / terciario |
| Bordes | `white/10`, `white/15`, `white/20` | 1px sutil → medio |

**Reglas:** un solo azul de marca (sin degradados púrpura). El cian es puntual (datos/estados), no decorativo. Superficies casi-negras diferenciadas por 1px de borde, no por sombras difusas.

## 3. Tipografía

| Rol | Familia | Uso |
|---|---|---|
| Display | **Cabinet Grotesk** (700/800) | H1–H2, `tracking-tighter`, `leading-none` |
| Texto | **IBM Plex Sans** (300–500) | Párrafos, UI |
| Mono | **JetBrains Mono** (400/500) | Datos, códigos, coordenadas, overlines, etiquetas `tracking-[0.2em] uppercase` |

Utilidades Tailwind `font-display / font-sans / font-mono` (centralizadas en config). Carga vía `<link>` en `<head>` (no `@import`).

## 4. Espaciado y layout

- Contenedor: `max-w-[1600px]`, padding `px-4 md:px-8 lg:px-12`.
- Ritmo de sección: `py-24 md:py-32 lg:py-40`.
- Rejillas "data-dense" con **gap de 1px** sobre `bg-white/10` (efecto de líneas técnicas) y bordes `border-white/10`.
- Composición asimétrica, alineada a la izquierda, con aire; kicker mono numerado (`01 /`, `02 /`…) por sección.

## 5. Movimiento

- Reveals en scroll (`.reveal`), subrayados animados, hover de borde azul, cursor contextual, HUD con progreso.
- **Todo respeta `prefers-reduced-motion`**: se desactiva Lenis y el 3D, y se sirve la narrativa estática.
- Duraciones 0.3–0.9 s, easing `cubic-bezier(0.16,1,0.3,1)`. Sin animación gratuita: cada efecto refuerza el relato (ensamblaje, flujo, conexión).

## 6. 3D (R3F)

- Geometría **procedural** (sin GLB): materiales metálicos oscuros (`metalness` alto), acentos emisivos azul/cian, luces tipo estudio (Lightformers), Bloom sutil + Vignette.
- Degradación: menos partículas y sin postFX en móvil; `frameloop` en demanda fuera de viewport; montaje tras carga; `?capture=1` congela para QA.
- Fallback sin WebGL / reduced-motion: componente **`Blueprint`** (planos SVG propios) — nunca fotos externas.

## 7. Iconografía e imágenes

- Iconos: **lucide-react**, trazo fino, `size` 11–16 en UI, siempre `aria-hidden` cuando son decorativos.
- Imágenes de marca: **arte propio** (`Blueprint`, `Logo`, `og-image.svg`). Sin stock hotlinkeado. La fotografía real de PERGE (bodegas, faena, productos) reemplazará los blueprints cuando exista y esté licenciada.

## 8. Componentes base

- **Botón primario:** `bg-brand hover:bg-brand-hover`, mono `text-[11px] tracking-widest uppercase`, sin radio.
- **Botón secundario:** `border-white/20 hover:border-white/50`, transparente.
- **Panel técnico:** `bg-ink border border-white/10`, hover `bg-ink-1`.
- **Input:** `bg-ink-1 border-white/10 focus:border-brand focus:ring-1 focus:ring-brand`, sin radio; label mono asociada.
- **Overline/kicker:** mono, `tracking-[0.3em] uppercase text-brand`, con índice `NN /`.

## 9. Accesibilidad (reglas)

- Contraste alto sobre fondo oscuro; foco visible (anillo azul `:focus-visible`).
- Botones/enlaces reales, jerarquía de headings, landmarks (`main`), skip-link.
- El contenido esencial **nunca** vive solo dentro del canvas.
- Formularios con labels asociadas, `aria-invalid`, errores en `role="alert"`.

## 10. Qué evitar

Degradados púrpura · glassmorphism excesivo · esquinas muy redondeadas (máx 2px) · tarjetas con sombra difusa · stock genérico · copy corporativo vago ("construimos el futuro") · cifras/afirmaciones inventadas · 3D decorativo sin relación con el negocio · animación sin propósito.
