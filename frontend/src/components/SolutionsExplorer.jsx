import { useRef, useState } from "react";
import { ArrowUpRight, Plus, RotateCw } from "lucide-react";
import { ViewerCanvas } from "./three/ViewerCanvas";
import { CATEGORIES } from "../data/demo";
import { useInView } from "../lib/useEnvironment";

const HOTSPOTS = [
  { id: "h1", x: "52%", y: "30%", label: "Motor / accionamiento" },
  { id: "h2", x: "70%", y: "62%", label: "Línea de aspiración" },
  { id: "h3", x: "40%", y: "52%", label: "Cuerpo configurable" },
];

export const SolutionsExplorer = ({ caps }) => {
  const ref = useRef(null);
  const inView = useInView(ref, "300px");
  const [active, setActive] = useState(0);
  const [openHot, setOpenHot] = useState(null);
  const cat = CATEGORIES[active];

  return (
    <section
      id="soluciones"
      ref={ref}
      data-testid="solutions-section"
      className="relative bg-[#0a0a0a] border-t border-white/10 py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-4">
              02 / Explorador conceptual
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none max-w-2xl">
              Líneas de solución, inspeccionables en tiempo real.
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 border border-white/15 px-3 py-1.5 self-start">
            Contenido demostrativo
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-white/10 border border-white/10">
          {/* Category list */}
          <div className="lg:col-span-3 bg-[#0a0a0a]">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.id}
                onClick={() => {
                  setActive(i);
                  setOpenHot(null);
                }}
                data-cursor="Explorar"
                data-testid={`category-${c.id}`}
                className={`w-full text-left px-5 py-5 border-b border-white/10 last:border-b-0 transition-colors group ${
                  i === active ? "bg-[#121212]" : "hover:bg-[#101010]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest" style={{ color: i === active ? c.accent : "#52525b" }}>
                    {c.code}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full transition-all"
                    style={{ background: i === active ? c.accent : "#27272a" }}
                  />
                </div>
                <div className={`font-display text-lg font-medium mt-2 tracking-tight ${i === active ? "text-white" : "text-neutral-400"}`}>
                  {c.name}
                </div>
                <div className="text-xs text-neutral-500 mt-1 leading-relaxed">{c.desc}</div>
              </button>
            ))}
          </div>

          {/* 3D viewer */}
          <div className="lg:col-span-6 bg-[#0c0c0c] relative min-h-[420px] lg:min-h-[560px] tech-grid-bg">
            <div className="absolute top-4 left-4 z-10 font-mono text-[10px] tracking-widest text-neutral-500 flex items-center gap-2">
              <RotateCw size={11} /> {caps.mobile ? "TOCA Y ARRASTRA" : "ARRASTRA PARA ROTAR · SCROLL PARA ZOOM"}
            </div>
            <div className="absolute inset-0" data-cursor="Arrastrar">
              {inView && caps.webgl && !caps.reducedMotion ? (
                <ViewerCanvas accent={cat.accent} autoRotate mobile={caps.mobile} />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1620623318802-1c59fc26abe4?crop=entropy&cs=srgb&fm=jpg&q=70&w=900"
                    alt="Esquema técnico de solución"
                    className="max-h-[80%] object-contain opacity-50"
                  />
                </div>
              )}
            </div>

            {/* Hotspots (desktop / non-reduced) */}
            {!caps.mobile &&
              HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  style={{ left: h.x, top: h.y }}
                  onClick={() => setOpenHot(openHot === h.id ? null : h.id)}
                  data-testid={`hotspot-${h.id}`}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  aria-label={h.label}
                >
                  <span className="relative flex items-center justify-center">
                    <span className="absolute w-7 h-7 rounded-full border border-[#005ce6]/50 animate-ping" />
                    <span className="w-5 h-5 rounded-full bg-black/70 border border-[#005ce6] flex items-center justify-center">
                      <Plus size={11} className="text-[#005ce6]" />
                    </span>
                  </span>
                  {openHot === h.id && (
                    <span className="absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/90 border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-wider text-white">
                      {h.label}
                    </span>
                  )}
                </button>
              ))}
          </div>

          {/* Specs panel */}
          <div className="lg:col-span-3 bg-[#0a0a0a] p-6 flex flex-col">
            <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mb-1">
              Especificación de ejemplo
            </div>
            <div className="font-display text-xl font-medium tracking-tight mb-5" style={{ color: cat.accent }}>
              {cat.name}
            </div>
            <ul className="space-y-3 text-sm flex-1">
              {[
                ["Variantes", "Múltiples"],
                ["Configuración", "Por requerimiento"],
                ["Documentación", "Bajo solicitud"],
                ["Disponibilidad", "Bajo consulta"],
                ["Origen", "Importación coord."],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-neutral-500 font-mono text-[11px] tracking-wider uppercase">{k}</span>
                  <span className="text-neutral-200 text-xs text-right">{v}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 mt-6">
              <button
                onClick={() => document.querySelector("#producto")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Ver producto"
                data-testid="explorer-view-product"
                className="w-full bg-[#005ce6] hover:bg-[#004bbf] text-white font-mono text-[11px] tracking-widest uppercase py-3 flex items-center justify-center gap-2 transition-colors"
              >
                Ver producto <ArrowUpRight size={13} />
              </button>
              <button
                onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Cotizar"
                data-testid="explorer-quote"
                className="w-full border border-white/20 hover:border-white/50 text-white font-mono text-[11px] tracking-widest uppercase py-3 transition-colors"
              >
                Solicitar cotización
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
