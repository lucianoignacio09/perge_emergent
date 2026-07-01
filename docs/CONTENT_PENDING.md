# CONTENT_PENDING.md — Información real que falta

> Todo el contenido actual es **demostrativo/conceptual** (centralizado en `frontend/src/data/demo.js`). Este documento lista lo que PERGE debe **validar y proveer** para pasar de concepto a producción. No se ha inventado ningún dato: cifras, clientes, certificaciones, cobertura y casos quedaron deliberadamente fuera.

## 1. Catálogo

- [ ] **Categorías reales** y su jerarquía (subcategorías). Hoy: 5 categorías conceptuales.
- [ ] **Productos reales** por categoría: nombre, código, descripción, aplicaciones.
- [ ] **Variantes** reales (no colores de demo) y cómo se configuran.
- [ ] **Especificaciones técnicas** verificadas (hoy: "Configurable", "Según variante"…).
- [ ] Qué productos llevan **precio visible**, cuáles son **bajo cotización** y cuáles **a medida**.
- [ ] **Fichas técnicas / documentos** descargables reales (hoy: enlaces simulados).
- [ ] **Galería** e imágenes por producto (ver §4).

## 2. Capacidades y operación

- [ ] Descripción real y alcance de: importación, logística, bodegaje, transporte, coordinación comercial, soluciones especiales.
- [ ] **Cobertura geográfica** real (hoy: sin afirmar; coordenadas del footer son decorativas).
- [ ] Capacidad logística concreta que se quiera comunicar (sin inventar cifras).
- [ ] Servicios asociados (asesoría, financiamiento, postventa) si aplican.

## 3. Marca y contacto

- [ ] **Logo oficial** vectorial (hoy: mark reconstruido en SVG a partir del concepto).
- [ ] **Datos de contacto** reales: correo, teléfono, dirección, horarios.
- [ ] Canales (WhatsApp/ejecutivo) y **destino real del formulario** (backend/CRM).
- [ ] Textos legales: privacidad, términos, tratamiento de datos (necesario si se activa analítica/consentimiento).
- [ ] Redes sociales / enlaces corporativos.

## 4. Imágenes y fotografía

- [ ] **Fotografía real** de PERGE (bodegas, faena, equipos, productos) con **licencia** para uso comercial. Reemplazará los `Blueprint` SVG donde convenga.
- [ ] **Modelos 3D (GLB)** reales por categoría/producto (hoy: geometría procedural genérica).
- [ ] **Imagen OG** definitiva en PNG 1200×630 (hoy: `og-image.svg` propio; algunos scrapers no renderizan SVG).
- [ ] **Favicon** en PNG/ICO para navegadores que no soportan SVG + `apple-touch-icon` 180×180.

## 5. Copys y mensajes aprobados

- [ ] Validación del **claim principal** ("De la necesidad al destino" / "Productos, abastecimiento y logística conectados").
- [ ] Copys de **propuesta de valor** (4 pilares) y **proceso comercial** (4 pasos) — hoy redactados de forma conservadora a partir del brief.
- [ ] Tono/voz definitivos y revisión de estilo (ES-CL).
- [ ] i18n (inglés) si se requiere alcance internacional.

## 6. Datos que NO deben usarse hasta ser verificados

Años de experiencia · número de clientes · certificaciones · socios/partners · marcas representadas · proveedores · operaciones internacionales · casos de éxito · testimonios · estadísticas de ventas · cifras de cobertura. **Ninguno está presente en el sitio**; incorporarlos solo con respaldo real.

## 7. Técnico / operacional (para producción)

- [ ] Dominio y **canonical** definitivos (hoy sin `canonical` para no fijar uno incorrecto).
- [ ] Decisión sobre **analítica** con aviso de consentimiento (se eliminó PostHog).
- [ ] Endpoint real del formulario + antispam.
- [ ] `robots.txt` / `sitemap.xml` cuando haya rutas reales.
