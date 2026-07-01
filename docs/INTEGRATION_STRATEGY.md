# INTEGRATION_STRATEGY.md — Cómo integrar esta propuesta con la plataforma real de PERGE

> Premisa: **no** asumir una fusión automática. Este repo es una **exploración visual y técnica**, no un módulo listo para pegar. Lo valioso aquí es el **sistema de diseño**, la **narrativa** y varios **componentes autocontenidos**; el resto se adapta o se reconstruye según el stack destino.

---

## 1. Qué puede copiarse casi directo

- **Tokens de diseño** (`tailwind.config.js`): paleta `brand/cyan/ink`, familias tipográficas. Portables a cualquier proyecto Tailwind.
- **`Blueprint.jsx`**, **`Logo.jsx`**: SVG puro, sin dependencias; copiar y usar.
- **Contenido** (`data/demo.js`): estructura de etapas, categorías, producto, capacidades, propuesta de valor y proceso. Sirve de esquema para el modelo real.
- **Assets** `public/favicon.svg`, `site.webmanifest`, `og-image.svg`: base de identidad web.
- **CSS de sistema** (`index.css`): grano, retícula técnica, cursor, reveals, focus/skip-link.

## 2. Qué debe adaptarse

- **Componentes de sección** (`ValueProps`, `CommercialProcess`, `Capabilities`, `SolutionsExplorer`, `ProductView`, `QuoteForm`): la estructura y estilos se reutilizan, pero deben **recibir datos por props/CMS** en lugar de importar `demo.js`.
- **`useEnvironment` / `scrollState`**: patrones válidos; adaptarlos a los hooks/estado del proyecto destino.
- **Formulario**: el markup accesible se reutiliza; **conectar** a la API real (validación server-side, antispam, almacenamiento).

## 3. Qué debe reconstruirse

- **Capa 3D** (`three/*`): conservar la *dirección* (materiales, luces, ensamblaje), pero en producción sustituir geometría procedural por **GLB optimizados** (Draco/meshopt) por categoría real, con `Suspense` + `useGLTF.preload`.
- **Narrativa del hero** (`Journey`): si el destino usa SSR/Next, reimplementar el *pinning* con el sistema de scroll de ese framework; evitar depender de medir layout en JS.
- **Catálogo**: hoy es demostrativo. Reconstruir sobre el modelo de datos real (ver §6).

## 4. Qué NO debe usarse

- Nada de la **capa Emergent** (ya eliminada aquí): PostHog, `emergent-main.js`, badge, `@emergentbase/visual-edits`, `emergentintegrations`.
- **CRA/CRACO** como build de producción: está deprecado. No portar el `craco.config.js`.
- El **backend boilerplate** (`backend/server.py`, "Hello World" + Mongo status): no aporta; el backend real de PERGE define sus propios endpoints.

## 5. Dependencias, conflictos y riesgos

- **Runtime real (mantener):** `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`.
- **Conflicto de versiones:** React 19 + `react-scripts` 5 obliga a instalar con **yarn (corepack)**; con npm falla por hoisting de `ajv`. En el destino, un build moderno (Vite/Next) elimina el problema.
- **Riesgo de peso:** el bundle está dominado por el 3D (~360 kB gzip). Cargar el canvas con `React.lazy`/import dinámico y solo cuando haya WebGL.
- **Riesgo de licencia:** ya no hay imágenes externas; mantener esa política en el destino.

## 6. Modelo de catálogo (dejar preparado, sin BD todavía)

Estructura conceptual compatible con el negocio (multi-categoría, variantes, cotización):

```
Category { id, code, name, desc, parentId?, accent }
Product  { id, code, name, categoryIds[], tagline, priced: bool,
           price?, availability, specs[{k,v}], variants[{id,name,color}],
           features[], applications[], docs[{name,url}], gallery[],
           related[], customizable: bool, quoteOnly: bool }
Requirement/Quote { contact, company, type, categoryId, description,
                    attachments[], preference } → API
```

Preparado para: subcategorías, productos con/sin precio, bajo cotización, personalizados, filtros y buscador futuros. **No** montar una BD solo para demostrar; introducirla cuando exista contenido real y CMS.

## 7. Orden recomendado

1. Portar **tokens + tipografía + CSS de sistema** al design system del destino.
2. Portar **`Blueprint`, `Logo`, assets** de identidad.
3. Adaptar **secciones estáticas** (ValueProps, Process, Capabilities, Footer) con datos por props.
4. Definir el **modelo de catálogo** y conectar Solutions/Product a datos reales.
5. Reconstruir la **capa 3D** con GLB por categoría, cargada de forma diferida.
6. Conectar el **formulario** a la API (validación + antispam + tracking).
7. Reimplementar el **hero narrativo** en el sistema de scroll del destino.

## 8. Estrategia por ramas / componentes

- **Por ramas:** integrar en pasos (`feat/design-tokens`, `feat/blueprint`, `feat/catalog-model`, `feat/hero-3d`), cada uno con su PR y verificación de build/a11y/perf. No un "big-bang merge".
- **Por componentes:** tratar cada sección como una unidad portable con contrato de props claro; documentar props y datos esperados. Priorizar lo de menor riesgo (tokens, SVG, secciones estáticas) antes de lo de mayor riesgo (3D, hero, catálogo).

## 9. Recomendación de stack destino

Si se decide una base productiva: **Vite + React + TypeScript** (o **Next.js** si se necesita SSR/SEO fuerte de catálogo), Tailwind con estos tokens, R3F para 3D con GLB, y un CMS/headless para el catálogo. Migrar el contenido de `data/demo.js` como esquema inicial.
