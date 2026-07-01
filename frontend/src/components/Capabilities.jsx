import { useRef, useState } from "react";
import { CAPABILITIES } from "../data/demo";
import { useInView } from "../lib/useEnvironment";

const NODES = [
  { x: 180, y: 130 },
  { x: 500, y: 90 },
  { x: 820, y: 130 },
  { x: 180, y: 430 },
  { x: 500, y: 470 },
  { x: 820, y: 430 },
];
const CENTER = { x: 500, y: 280 };

export const Capabilities = () => {
  const ref = useRef(null);
  const inView = useInView(ref, "-80px");
  const [active, setActive] = useState(null);

  return (
    <section
      id="capacidades"
      ref={ref}
      data-testid="capabilities-section"
      className="relative bg-ink border-t border-white/10 py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" />
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="font-mono text-[11px] tracking-[0.3em] text-brand uppercase mb-4">
              04 / Capacidades operativas
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none max-w-2xl">
              Una infraestructura que conecta cada etapa.
            </h2>
          </div>
          <p className="text-neutral-400 max-w-sm text-sm leading-relaxed">
            Las capacidades que respaldan a la comercializadora operan como un sistema único, no como servicios aislados.
          </p>
        </div>

        {/* Desktop operative map */}
        <div className="hidden md:block relative">
          <svg
            viewBox="0 0 1000 560"
            className="w-full"
            style={{ maxHeight: "640px" }}
            role="group"
            aria-label="Mapa de capacidades operativas de PERGE"
          >
            {/* Connections */}
            {NODES.map((n, i) => {
              const on = active === null || active === i;
              return (
                <line
                  key={`l${i}`}
                  x1={CENTER.x}
                  y1={CENTER.y}
                  x2={n.x}
                  y2={n.y}
                  stroke={active === i ? "#005ce6" : "rgba(255,255,255,0.12)"}
                  strokeWidth={active === i ? 1.6 : 1}
                  strokeDasharray="4 6"
                  style={{
                    opacity: on ? 1 : 0.25,
                    transition: "all 0.4s ease",
                    animation: inView ? `dash 3s linear infinite` : "none",
                  }}
                />
              );
            })}

            {/* Center node */}
            <g>
              <circle cx={CENTER.x} cy={CENTER.y} r="58" fill="#0a0a0a" stroke="#005ce6" strokeWidth="1.5" />
              <circle cx={CENTER.x} cy={CENTER.y} r="70" fill="none" stroke="rgba(0,92,230,0.3)" strokeWidth="1">
                {inView && <animate attributeName="r" values="62;78;62" dur="3s" repeatCount="indefinite" />}
              </circle>
              <text x={CENTER.x} y={CENTER.y - 4} textAnchor="middle" className="font-display" fill="#fff" fontSize="22" fontWeight="700">
                PERGE
              </text>
              <text x={CENTER.x} y={CENTER.y + 16} textAnchor="middle" fill="#71717a" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="2">
                OPERACIÓN
              </text>
            </g>

            {/* Capability nodes */}
            {NODES.map((n, i) => {
              const c = CAPABILITIES[i];
              const isActive = active === i;
              return (
                <g
                  key={c.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${c.name}: ${c.desc}`}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                  style={{ cursor: "pointer" }}
                  data-testid={`capability-node-${c.id}`}
                >
                  <circle cx={n.x} cy={n.y} r="46" fill={isActive ? "#101b30" : "#101010"} stroke={isActive ? "#005ce6" : "rgba(255,255,255,0.15)"} strokeWidth="1.2" style={{ transition: "all 0.3s ease" }} />
                  <circle cx={n.x} cy={n.y - 20} r="2.5" fill={isActive ? "#005ce6" : "#3f3f46"} />
                  <text x={n.x} y={n.y + 2} textAnchor="middle" fill={isActive ? "#fff" : "#a1a1aa"} fontSize="13" fontFamily="Cabinet Grotesk, sans-serif" fontWeight="600" style={{ transition: "fill 0.3s" }}>
                    {c.name.split(" ")[0]}
                  </text>
                  <text x={n.x} y={n.y + 18} textAnchor="middle" fill="#52525b" fontSize="8" fontFamily="JetBrains Mono" letterSpacing="1.5">
                    {c.code}
                  </text>
                </g>
              );
            })}
            <style>{`@keyframes dash { to { stroke-dashoffset: -100; } }`}</style>
          </svg>

          {/* Active description */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center min-h-[60px] pointer-events-none"
            aria-live="polite"
          >
            {active !== null && (
              <div className="reveal in">
                <div className="font-display text-2xl font-bold tracking-tight">{CAPABILITIES[active].name}</div>
                <div className="text-neutral-400 text-sm mt-1">{CAPABILITIES[active].desc}</div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile stacked chain */}
        <div className="md:hidden space-y-px bg-white/10 border border-white/10">
          {CAPABILITIES.map((c, i) => (
            <div key={c.id} className="bg-ink p-5 flex items-start gap-4" data-testid={`capability-row-${c.id}`}>
              <div className="font-mono text-[10px] tracking-widest text-brand pt-1">{c.code}</div>
              <div>
                <div className="font-display text-lg font-medium tracking-tight">{c.name}</div>
                <div className="text-neutral-400 text-sm mt-1">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
