import { useRef, useState } from "react";
import { FileText, ArrowUpRight, Layers } from "lucide-react";
import { ViewerCanvas } from "./three/ViewerCanvas";
import { PRODUCT } from "../data/demo";
import { useInView } from "../lib/useEnvironment";

export const ProductView = ({ caps }) => {
  const ref = useRef(null);
  const inView = useInView(ref, "300px");
  const [variant, setVariant] = useState(1);
  const v = PRODUCT.variants[variant];

  return (
    <section
      id="producto"
      ref={ref}
      data-testid="product-section"
      className="relative bg-[#0c0c0c] border-t border-white/10 py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="mb-14">
          <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-4">
            03 / Vista de producto
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none">
            Una ficha viva, no una imagen estática.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {/* Viewer */}
          <div className="bg-[#0a0a0a] relative min-h-[440px] lg:min-h-[640px] tech-grid-bg">
            <div className="absolute top-5 left-5 z-10">
              <div className="font-mono text-[10px] tracking-widest text-neutral-500">{PRODUCT.code}</div>
              <div className="font-mono text-[9px] tracking-widest text-neutral-600 mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" /> RENDER DEMOSTRATIVO
              </div>
            </div>
            <div className="absolute inset-0" data-cursor="Arrastrar">
              {inView && caps.webgl && !caps.reducedMotion ? (
                <ViewerCanvas accent={v.color} autoRotate mobile={caps.mobile} />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1637142375182-2c378fcbe061?crop=entropy&cs=srgb&fm=jpg&q=70&w=900"
                    alt="Render de producto industrial"
                    className="max-h-full object-cover opacity-50"
                  />
                </div>
              )}
            </div>
            {/* Variant selector */}
            <div className="absolute bottom-5 left-5 z-10 flex items-center gap-3">
              <span className="font-mono text-[9px] tracking-widest text-neutral-500 flex items-center gap-1.5">
                <Layers size={11} /> VARIANTE
              </span>
              {PRODUCT.variants.map((vr, i) => (
                <button
                  key={vr.id}
                  onClick={() => setVariant(i)}
                  data-cursor="Cambiar"
                  data-testid={`variant-${vr.id}`}
                  aria-label={vr.name}
                  className={`w-7 h-7 border transition-all ${variant === i ? "border-white scale-110" : "border-white/30"}`}
                  style={{ background: vr.color }}
                />
              ))}
              <span className="font-mono text-[10px] text-neutral-400">{v.name}</span>
            </div>
          </div>

          {/* Info */}
          <div className="bg-[#0a0a0a] p-7 md:p-10 flex flex-col">
            <div className="font-mono text-[11px] tracking-widest text-[#005ce6] uppercase mb-2">
              {PRODUCT.category}
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight leading-none mb-3">
              {PRODUCT.name}
            </h3>
            <p className="text-neutral-400 leading-relaxed mb-6">{PRODUCT.tagline}</p>

            <div className="inline-flex self-start items-center gap-2 border border-white/15 px-3 py-1.5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-300">
                {PRODUCT.availability}
              </span>
            </div>

            {/* Specs grid */}
            <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 mb-7">
              {PRODUCT.specs.map((s) => (
                <div key={s.k} className="bg-[#0a0a0a] p-4">
                  <div className="font-mono text-[9px] tracking-widest uppercase text-neutral-500 mb-1">{s.k}</div>
                  <div className="text-sm text-neutral-200">{s.v}</div>
                </div>
              ))}
            </div>

            {/* Features + applications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
              <div>
                <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mb-3">Características</div>
                <ul className="space-y-2">
                  {PRODUCT.features.map((f) => (
                    <li key={f} className="text-sm text-neutral-300 flex gap-2">
                      <span className="text-[#005ce6] mt-0.5">—</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mb-3">Aplicaciones</div>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT.applications.map((a) => (
                    <span key={a} className="font-mono text-[10px] tracking-wider text-neutral-300 border border-white/15 px-2.5 py-1">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Docs */}
            <div className="mb-8">
              <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mb-3">
                Documentación (simulada)
              </div>
              <div className="space-y-px bg-white/10 border border-white/10">
                {PRODUCT.docs.map((d) => (
                  <button
                    key={d}
                    data-cursor="Ver"
                    data-testid={`doc-${d.slice(0, 5)}`}
                    onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                    className="w-full bg-[#0a0a0a] hover:bg-[#141414] transition-colors flex items-center justify-between px-4 py-3 text-left"
                  >
                    <span className="text-sm text-neutral-300 flex items-center gap-2">
                      <FileText size={13} className="text-neutral-500" /> {d}
                    </span>
                    <ArrowUpRight size={13} className="text-neutral-600" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <button
                onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Cotizar"
                data-testid="product-quote-btn"
                className="flex-1 bg-[#005ce6] hover:bg-[#004bbf] text-white font-mono text-[11px] tracking-widest uppercase py-4 flex items-center justify-center gap-2 transition-colors"
              >
                Solicitar cotización <ArrowUpRight size={14} />
              </button>
              <button
                onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Enviar"
                data-testid="product-requirement-btn"
                className="flex-1 border border-white/20 hover:border-white/50 text-white font-mono text-[11px] tracking-widest uppercase py-4 transition-colors"
              >
                Enviar requerimiento técnico
              </button>
            </div>
            <p className="font-mono text-[9px] text-neutral-600 mt-4">
              * Todos los datos de esta ficha son demostrativos y no constituyen una oferta comercial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
