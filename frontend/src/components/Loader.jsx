import { useEffect, useState } from "react";
import { Logo } from "./Logo";

// Industrial loading sequence: mono counter + drawing wireframe lines.
export const Loader = ({ onDone }) => {
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let cur = 0;
    const id = setInterval(() => {
      cur += Math.random() * 9 + 3;
      if (cur >= 100) {
        cur = 100;
        clearInterval(id);
        setTimeout(() => {
          setHidden(true);
          setTimeout(() => onDone && onDone(), 700);
        }, 350);
      }
      setPct(Math.floor(cur));
    }, 110);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div
      data-testid="loader"
      className={`fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col items-center justify-center transition-all duration-700 ${
        hidden ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ clipPath: hidden ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)" }}
    >
      <div className="tech-grid-bg absolute inset-0 opacity-40" />
      <div className="relative flex flex-col items-center">
        <Logo size={46} showText={false} />
        <div className="font-display text-2xl font-bold tracking-tight mt-5">PERGE</div>
        <div className="font-mono text-[10px] tracking-[0.35em] text-neutral-500 uppercase mt-1">
          Comercializadora
        </div>

        <div className="mt-10 w-[240px] sm:w-[320px]">
          <div className="flex justify-between font-mono text-[10px] tracking-widest text-neutral-500 mb-2">
            <span>INICIALIZANDO OPERACIÓN</span>
            <span data-testid="loader-pct">{String(pct).padStart(3, "0")}%</span>
          </div>
          <div className="h-px w-full bg-white/10 relative overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-[#005ce6] transition-[width] duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between mt-3 font-mono text-[9px] text-neutral-600">
            <span>ORIGEN</span>
            <span className="blink text-[#005ce6]">●</span>
            <span>DESTINO</span>
          </div>
        </div>
      </div>
    </div>
  );
};
