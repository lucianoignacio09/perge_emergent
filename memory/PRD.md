# PRD — PERGE Comercializadora (Experiencia web conceptual)

## Problem statement (original)
Diseñar y desarrollar desde cero una experiencia web conceptual de alto impacto para la nueva unidad **PERGE Comercializadora** (importación, logística, transporte, bodegaje, comercialización especializada). Debe ser premium, inmersiva, industrial, cinematográfica e interactiva, con 3D de alta calidad y narrativa de scroll bajo el concepto **“De la necesidad al destino”**. No es una tienda genérica. Contenido marcado como demostrativo.

## User choices (confirmadas)
- Stack: React + Three.js/R3F + GSAP (CRA, no Next.js).
- Formulario: solo demo frontend, sin envío real.
- Acento de marca: azul industrial PERGE (#005CE6).
- Idioma: solo español.
- Sonido ambiental industrial sutil: sí (off por defecto, con control).

## Arquitectura / tareas hechas (2026-06-30)
- Frontend React + R3F + drei + postprocessing + gsap + lenis.
- Loader industrial, cursor contextual, navbar responsive, toggle de audio WebAudio.
- Hero 3D + narrativa de scroll de 7 etapas con módulo 3D que se ensambla (canvas pinneado).
- Explorador conceptual de soluciones (5 categorías) con visor 3D interactivo + hotspots + specs.
- Vista de producto demostrativa (3D, variantes, specs, docs simuladas, CTAs).
- Mapa operativo de capacidades (SVG interconectado) + versión móvil apilada.
- Formulario conceptual de cotización (validación, confirmación simulada, disclaimer de demo).
- Fallbacks: `JourneyStatic` para reduced-motion / sin WebGL. Modo `?capture=1` para QA.
- Sin backend nuevo (server.py por defecto intacto). Sin secretos expuestos.

## Personas
- Cliente B2B/industrial evaluando capacidad de abastecimiento e importación.
- Equipo PERGE mostrando la visión de la nueva unidad.

## Core requirements (estáticos)
Experiencia inmersiva, narrativa de scroll, explorador 3D, ficha de producto, capacidades, conversión, responsive real, accesibilidad, rendimiento, código mantenible.

## Implementado
- [x] Todas las secciones del entregable (1–13) + loading + fallbacks WebGL/reduced-motion.

## Backlog / próximos pasos
- P1: Conectar formulario a backend real (FastAPI + Mongo) con validación.
- P1: Reemplazar geometrías procedurales por modelos GLB optimizados por categoría.
- P2: CMS de catálogo; descargas de fichas reales.
- P2: i18n (ES/EN); métricas de performance; microsonidos por etapa.

## Estado de integraciones
- Formulario: SIMULADO (frontend, sin envío/almacenamiento).
- Audio: WebAudio generado en cliente (sin archivos).
