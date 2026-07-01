// Contenido demostrativo — no representa afirmaciones verificadas sobre PERGE.

export const JOURNEY_STAGES = [
  {
    id: "00",
    code: "ORIGIN.00",
    kicker: "De la necesidad al destino",
    title: "Una operación, conectada de extremo a extremo.",
    body:
      "PERGE Comercializadora transforma requerimientos técnicos en soluciones coordinadas, desde el origen hasta su entrega.",
    meta: "EXPERIENCIA CONCEPTUAL",
  },
  {
    id: "01",
    code: "STAGE.01",
    kicker: "Etapa 01",
    title: "Necesidad",
    body:
      "Una empresa plantea un producto, un requerimiento técnico o un problema operativo que debe resolverse con precisión.",
    meta: "INPUT / REQUERIMIENTO",
  },
  {
    id: "02",
    code: "STAGE.02",
    kicker: "Etapa 02",
    title: "Solución",
    body:
      "Identificamos, seleccionamos o configuramos una alternativa, evaluando especificaciones, variantes y viabilidad.",
    meta: "CONFIGURACIÓN",
  },
  {
    id: "03",
    code: "STAGE.03",
    kicker: "Etapa 03",
    title: "Origen",
    body:
      "La solución se conecta con proveedores, fabricación o abastecimiento especializado en la red comercial adecuada.",
    meta: "SOURCING",
  },
  {
    id: "04",
    code: "STAGE.04",
    kicker: "Etapa 04",
    title: "Importación",
    body:
      "El producto entra en una cadena de coordinación internacional, documentación y control aduanero.",
    meta: "CADENA GLOBAL",
  },
  {
    id: "05",
    code: "STAGE.05",
    kicker: "Etapa 05",
    title: "Bodegaje",
    body:
      "La carga es recibida, organizada y preparada en infraestructura de almacenamiento controlado.",
    meta: "WAREHOUSE",
  },
  {
    id: "06",
    code: "STAGE.06",
    kicker: "Etapa 06",
    title: "Transporte",
    body:
      "La operación se conecta con distribución y despacho hacia el punto de destino definido.",
    meta: "DISTRIBUCIÓN",
  },
  {
    id: "07",
    code: "STAGE.07",
    kicker: "Etapa 07",
    title: "Entrega",
    body:
      "La solución llega al cliente con trazabilidad y respaldo, cerrando el ciclo de la operación.",
    meta: "DELIVERED",
  },
];

// Propuesta de valor — parte de las capacidades que el brief establece que
// PERGE ya posee (importación, bodegaje, transporte, logística, red de
// contactos, base de clientes, infraestructura). No inventa cifras ni clientes.
export const VALUE_PROPS = [
  {
    code: "VAL.01",
    title: "Infraestructura que ya opera",
    body:
      "La comercializadora no parte de cero: se apoya en capacidades reales de importación, bodegaje y transporte que PERGE ya ejecuta.",
  },
  {
    code: "VAL.02",
    title: "Productos técnicos, no genéricos",
    body:
      "Catálogo orientado a productos especializados, configurables o bajo requerimiento, con asesoría y cotización cuando el producto lo exige.",
  },
  {
    code: "VAL.03",
    title: "Una sola operación coordinada",
    body:
      "Del abastecimiento a la entrega, un mismo responsable coordina origen, importación, almacenamiento y despacho.",
  },
  {
    code: "VAL.04",
    title: "Pensada para escalar",
    body:
      "Enfocada en clientes B2B, con una estructura preparada para sumar categorías, variantes y, más adelante, atención B2C.",
  },
];

// Proceso comercial — qué ocurre tras un requerimiento (distinto del recorrido
// físico del producto que narra la sección de operación).
export const PROCESS = [
  { code: "P.01", title: "Requerimiento", body: "Planteas un producto, una especificación técnica o un problema a resolver." },
  { code: "P.02", title: "Evaluación", body: "Analizamos viabilidad, variantes y origen, y proponemos una alternativa." },
  { code: "P.03", title: "Cotización", body: "Formalizamos alcance, condiciones y la coordinación logística necesaria." },
  { code: "P.04", title: "Coordinación y entrega", body: "Gestionamos abastecimiento, importación, bodegaje y despacho hasta destino." },
];

export const CATEGORIES = [
  {
    id: "equipamiento",
    code: "CAT.EQ",
    name: "Equipamiento técnico",
    desc: "Equipos y componentes para operación especializada.",
    accent: "#005CE6",
  },
  {
    id: "industrial",
    code: "CAT.IN",
    name: "Soluciones industriales",
    desc: "Sistemas y conjuntos para procesos productivos.",
    accent: "#00E6FF",
  },
  {
    id: "infraestructura",
    code: "CAT.IF",
    name: "Infraestructura y operación",
    desc: "Módulos, estructuras y soporte operativo.",
    accent: "#4F8DF7",
  },
  {
    id: "configurables",
    code: "CAT.CF",
    name: "Productos configurables",
    desc: "Soluciones a medida según requerimiento.",
    accent: "#6E8BFF",
  },
  {
    id: "abastecimiento",
    code: "CAT.AB",
    name: "Abastecimiento especializado",
    desc: "Suministro recurrente y crítico bajo demanda.",
    accent: "#2DD4BF",
  },
];

export const PRODUCT = {
  code: "PRG-CFG-0042",
  name: "Módulo de Bombeo Configurable",
  category: "Soluciones industriales",
  availability: "Disponibilidad bajo consulta",
  tagline:
    "Conjunto hidráulico modular para operaciones de transferencia de fluidos en faena.",
  features: [
    "Arquitectura modular y escalable",
    "Configuración por requerimiento de caudal",
    "Instrumentación y monitoreo integrable",
    "Materiales seleccionables según ambiente",
  ],
  specs: [
    { k: "Caudal nominal", v: "Configurable" },
    { k: "Presión de trabajo", v: "Según variante" },
    { k: "Material estructura", v: "Acero / Inoxidable" },
    { k: "Protección eléctrica", v: "IP a definir" },
    { k: "Control", v: "Manual / Automatizado" },
    { k: "Origen", v: "Importación coordinada" },
  ],
  variants: [
    { id: "std", name: "Estándar", color: "#9CA3AF" },
    { id: "blue", name: "Industrial Azul", color: "#005CE6" },
    { id: "cyan", name: "Alta visibilidad", color: "#00E6FF" },
  ],
  docs: [
    "Ficha técnica (demostrativa)",
    "Esquema dimensional (demostrativo)",
    "Guía de configuración (demostrativa)",
  ],
  applications: ["Minería", "Construcción", "Tratamiento de aguas", "Procesos industriales"],
};

export const CAPABILITIES = [
  { id: "importacion", code: "OPS.01", name: "Importación", desc: "Coordinación internacional y aduanera." },
  { id: "logistica", code: "OPS.02", name: "Logística", desc: "Planificación y control de operaciones." },
  { id: "bodegaje", code: "OPS.03", name: "Bodegaje", desc: "Recepción, orden y preparación de carga." },
  { id: "transporte", code: "OPS.04", name: "Transporte", desc: "Distribución y despacho a destino." },
  { id: "comercial", code: "OPS.05", name: "Coordinación comercial", desc: "Vínculo entre necesidad y abastecimiento." },
  { id: "especiales", code: "OPS.06", name: "Soluciones especiales", desc: "Requerimientos a medida y críticos." },
];
