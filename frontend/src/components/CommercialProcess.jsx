import { PROCESS } from "../data/demo";
import { ArrowRight } from "lucide-react";

// Proceso comercial — tira compacta de 4 pasos que explica qué ocurre tras
// un requerimiento. Cierra el relato justo antes del formulario.
export const CommercialProcess = () => {
  return (
    <section
      id="proceso"
      data-testid="process-section"
      className="relative bg-ink border-t border-white/10 py-24 md:py-32"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="mb-14">
          <div className="font-mono text-[11px] tracking-[0.3em] text-brand uppercase mb-4">
            05 / Proceso comercial
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none max-w-2xl">
            Cómo trabajamos un requerimiento.
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {PROCESS.map((p, i) => (
            <li
              key={p.code}
              data-testid={`process-${p.code}`}
              className="relative bg-ink p-7 md:p-8 flex flex-col min-h-[200px]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-4xl font-bold text-white/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] tracking-widest text-brand">{p.code}</span>
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight mb-2">{p.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{p.body}</p>
              {i < PROCESS.length - 1 && (
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="hidden xl:block absolute top-1/2 -right-[9px] -translate-y-1/2 text-brand bg-ink"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <button
            onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
            data-cursor="Cotizar"
            data-testid="process-cta"
            className="bg-brand hover:bg-brand-hover text-white font-mono text-[11px] tracking-widest uppercase px-7 py-4 inline-flex items-center gap-3 transition-colors"
          >
            Iniciar un requerimiento <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};
