# PERGE Comercializadora — Exploración visual y técnica

Experiencia web **conceptual** para PERGE Comercializadora: *"De la necesidad al destino"*.
Este repositorio nació como prototipo generado con Emergent y fue **auditado y evolucionado** en la rama `audit/opus-visual-evolution`.

> Todo el contenido es demostrativo y **no** constituye afirmaciones verificadas sobre PERGE.

## Estructura

- **`frontend/`** — la experiencia (React 19 + R3F/Three.js + Tailwind). Ver [`frontend/README.md`](frontend/README.md).
- **`backend/`** — FastAPI de ejemplo (boilerplate desacoplado, no consumido por el frontend).
- **`docs/`** — auditoría y dirección:
  - [`EMERGENT_AUDIT.md`](docs/EMERGENT_AUDIT.md) — auditoría técnica, visual y de producto.
  - [`VISUAL_RESCUE_MATRIX.md`](docs/VISUAL_RESCUE_MATRIX.md) — qué se conservó / refactorizó / reconstruyó / eliminó.
  - [`PERGE_VISUAL_DIRECTION.md`](docs/PERGE_VISUAL_DIRECTION.md) — sistema y dirección visual.
  - [`INTEGRATION_STRATEGY.md`](docs/INTEGRATION_STRATEGY.md) — integración con la plataforma real.
  - [`CONTENT_PENDING.md`](docs/CONTENT_PENDING.md) — contenido real pendiente.

## Ejecutar el frontend

```bash
corepack enable
cd frontend
corepack yarn install
corepack yarn build
npx -y serve -s build -l 4173
```

Requiere **yarn vía corepack** (con npm falla el build por un conflicto de `ajv`). Detalles en `frontend/README.md`.
