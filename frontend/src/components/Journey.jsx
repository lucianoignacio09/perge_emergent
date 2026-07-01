import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Scene3D } from "./three/Scene3D";
import { JOURNEY_STAGES } from "../data/demo";
import { scrollState } from "../lib/scrollState";
import { useInView } from "../lib/useEnvironment";

const N = JOURNEY_STAGES.length;
const STAGE_VH = 88; // scroll height per stage (tighter than a full 100vh each)

const JourneyFallback = () => (
  <div className="absolute inset-0 overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1570996480724-2f2c6382863a?crop=entropy&cs=srgb&fm=jpg&q=70&w=1600"
      alt="Operación logística portuaria"
      className="w-full h-full object-cover opacity-40"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/40 to-[#0a0a0a]" />
    <div className="absolute inset-0 tech-grid-bg opacity-30" />
  </div>
);

export const Journey = ({ caps, ready }) => {
  const sectionRef = useRef(null);
  const [stage, setStage] = useState(0);
  const inView = useInView(sectionRef, "0px");
  const useWebGL = caps.webgl;
  const quality = caps.mobile ? "low" : "high";
  const capture = typeof window !== "undefined" && window.location.search.includes("capture");

  // Scroll-driven progress. Only recomputes on scroll/resize (rAF-throttled),
  // instead of reading layout every animation frame for the page's whole life.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let ticking = false;
    const compute = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      scrollState.journeyProgress = p;
      const active = Math.round(p * (N - 1));
      scrollState.stage = active;
      setStage((prev) => (prev !== active ? active : prev));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(compute);
      }
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollNext = () => {
    const next = document.querySelector("#soluciones");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="operacion"
      ref={sectionRef}
      data-testid="journey-section"
      style={{ height: `${N * STAGE_VH}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 3D layer */}
        <div className="absolute inset-0">
          {useWebGL && !caps.reducedMotion && ready ? (
            <Suspense fallback={<JourneyFallback />}>
              <Canvas
                frameloop={capture ? "demand" : inView ? "always" : "demand"}
                dpr={caps.mobile ? [1, 1.5] : [1, 1.75]}
                camera={{ position: [0, 0.5, 6.2], fov: 42 }}
                gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
                data-testid="journey-canvas"
              >
                <Scene3D quality={quality} postfx={!caps.mobile && !capture} />
              </Canvas>
            </Suspense>
          ) : (
            <JourneyFallback />
          )}
        </div>

        {/* Vignette + grid overlays */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,10,0.7)_100%)]" />

        {/* Top-left HUD */}
        <div className="absolute top-24 left-4 md:left-8 lg:left-12 pointer-events-none">
          <div className="font-mono text-[10px] tracking-[0.25em] text-neutral-500 uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#005ce6] pulse-dot" />
            {JOURNEY_STAGES[stage].meta}
          </div>
        </div>

        {/* Stage counter HUD (right) */}
        <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 lg:right-12 hidden sm:flex flex-col gap-2 pointer-events-none">
          {JOURNEY_STAGES.map((s, i) => (
            <div key={s.id} className="flex items-center gap-3 justify-end">
              <span
                className={`font-mono text-[10px] transition-colors duration-300 ${
                  i === stage ? "text-white" : "text-neutral-600"
                }`}
              >
                {s.id}
              </span>
              <span
                className={`h-px transition-all duration-300 ${
                  i === stage ? "w-8 bg-[#005ce6]" : "w-3 bg-white/20"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Stage content */}
        <div className="absolute inset-0 flex items-end md:items-center">
          <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 pb-24 md:pb-0">
            {stage === 0 ? (
              <div className="max-w-3xl" key="hero">
                <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-5 reveal in">
                  {JOURNEY_STAGES[0].kicker}
                </div>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.98] reveal in">
                  Productos, abastecimiento y logística{" "}
                  <span className="text-[#005ce6]">conectados</span> en una misma operación.
                </h1>
                <p className="text-base md:text-lg text-neutral-400 max-w-xl mt-6 leading-relaxed reveal in">
                  {JOURNEY_STAGES[0].body}
                </p>
                <div className="flex flex-wrap gap-4 mt-9">
                  <button
                    onClick={() => document.querySelector("#soluciones")?.scrollIntoView({ behavior: "smooth" })}
                    data-cursor="Explorar"
                    data-testid="hero-explore-btn"
                    className="group bg-[#005ce6] hover:bg-[#004bbf] text-white font-mono text-xs tracking-[0.15em] uppercase px-7 py-4 flex items-center gap-3 transition-colors"
                  >
                    Explorar soluciones
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                    data-cursor="Cotizar"
                    data-testid="hero-quote-btn"
                    className="bg-transparent border border-white/20 hover:border-white/60 text-white font-mono text-xs tracking-[0.15em] uppercase px-7 py-4 flex items-center gap-3 transition-colors"
                  >
                    Solicitar cotización
                  </button>
                </div>
                <button
                  onClick={scrollNext}
                  className="flex items-center gap-3 mt-14 text-neutral-500 hover:text-white transition-colors group"
                  data-testid="scroll-indicator"
                >
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
                    Scroll · de la necesidad al destino
                  </span>
                  <ArrowDown size={14} className="animate-bounce" />
                </button>
              </div>
            ) : (
              <div className="max-w-2xl" key={stage}>
                <div className="reveal in">
                  <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-4">
                    {JOURNEY_STAGES[stage].code} / {JOURNEY_STAGES[stage].kicker}
                  </div>
                  <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-none mb-5">
                    {JOURNEY_STAGES[stage].title}
                  </h2>
                  <p className="text-base md:text-lg text-neutral-400 leading-relaxed max-w-lg">
                    {JOURNEY_STAGES[stage].body}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
