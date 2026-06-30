import { JOURNEY_STAGES } from "../data/demo";
import { ArrowDown, ArrowRight } from "lucide-react";

const STAGE_IMG = [
  null,
  "https://images.unsplash.com/photo-1620623318802-1c59fc26abe4?crop=entropy&cs=srgb&fm=jpg&q=70&w=900",
  "https://images.unsplash.com/photo-1637142375182-2c378fcbe061?crop=entropy&cs=srgb&fm=jpg&q=70&w=900",
  "https://images.unsplash.com/photo-1570996480724-2f2c6382863a?crop=entropy&cs=srgb&fm=jpg&q=70&w=900",
];

// Accessible / no-WebGL / reduced-motion narrative: stacked stages.
export const JourneyStatic = () => {
  return (
    <section id="operacion" data-testid="journey-static" className="relative">
      {/* Hero */}
      <div className="relative min-h-[92vh] flex items-center overflow-hidden tech-grid-bg">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1570996480724-2f2c6382863a?crop=entropy&cs=srgb&fm=jpg&q=70&w=1600"
            alt="Operación logística portuaria"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/60 to-[#0a0a0a]" />
        </div>
        <div className="relative max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 w-full">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-5">
              De la necesidad al destino
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.98]">
              Productos, abastecimiento y logística{" "}
              <span className="text-[#005ce6]">conectados</span> en una misma operación.
            </h1>
            <p className="text-base md:text-lg text-neutral-400 max-w-xl mt-6 leading-relaxed">
              {JOURNEY_STAGES[0].body}
            </p>
            <div className="flex flex-wrap gap-4 mt-9">
              <button
                onClick={() => document.querySelector("#soluciones")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="hero-explore-btn"
                className="group bg-[#005ce6] hover:bg-[#004bbf] text-white font-mono text-xs tracking-[0.15em] uppercase px-7 py-4 flex items-center gap-3 transition-colors"
              >
                Explorar soluciones <ArrowRight size={15} />
              </button>
              <button
                onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="hero-quote-btn"
                className="border border-white/20 hover:border-white/60 text-white font-mono text-xs tracking-[0.15em] uppercase px-7 py-4 transition-colors"
              >
                Solicitar cotización
              </button>
            </div>
            <div className="flex items-center gap-3 mt-12 text-neutral-500 font-mono text-[10px] tracking-[0.25em] uppercase">
              Scroll · de la necesidad al destino <ArrowDown size={14} />
            </div>
          </div>
        </div>
      </div>

      {/* Stages */}
      <div className="border-t border-white/10">
        {JOURNEY_STAGES.slice(1).map((s, i) => (
          <div
            key={s.id}
            className="border-b border-white/10 py-16 md:py-24"
            data-testid={`journey-static-stage-${s.id}`}
          >
            <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-4">
                  {s.code} / {s.kicker}
                </div>
                <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tighter leading-none mb-4">
                  {s.title}
                </h2>
                <p className="text-neutral-400 leading-relaxed max-w-md">{s.body}</p>
                <div className="font-mono text-[10px] tracking-widest text-neutral-600 mt-5">{s.meta}</div>
              </div>
              <div className="lg:col-span-7 relative h-56 md:h-72 tech-grid-bg border border-white/10 overflow-hidden">
                <img
                  src={STAGE_IMG[i % STAGE_IMG.length] || STAGE_IMG[1]}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-35"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 font-mono text-5xl font-bold text-white/10">{s.id}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
