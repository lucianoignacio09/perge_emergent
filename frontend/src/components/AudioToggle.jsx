import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Ambient industrial drone, generated via WebAudio. OFF by default.
export const AudioToggle = () => {
  const [on, setOn] = useState(false);
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    // Low drone
    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.value = 56;
    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.value = 84;
    const g = ctx.createGain();
    g.gain.value = 0.18;

    // Slow LFO for subtle movement
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.06;
    lfo.connect(lfoGain).connect(master.gain);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 320;

    osc1.connect(g);
    osc2.connect(g);
    g.connect(filter).connect(master);
    osc1.start();
    osc2.start();
    lfo.start();
    return { ctx, master };
  };

  const toggle = async () => {
    if (!on) {
      // Flip UI state first so the label always reflects intent, even if the
      // browser's autoplay policy rejects the async resume() below.
      if (!nodesRef.current) nodesRef.current = build();
      const n = nodesRef.current;
      if (!n) return; // WebAudio unavailable — leave the toggle off.
      setOn(true);
      ctxRef.current = n.ctx;
      try {
        if (n.ctx.state === "suspended") await n.ctx.resume();
        n.master.gain.cancelScheduledValues(n.ctx.currentTime);
        n.master.gain.linearRampToValueAtTime(0.5, n.ctx.currentTime + 1.2);
      } catch (e) {
        // Ramp may fail if the context could not resume; UI stays consistent.
      }
    } else {
      setOn(false);
      const n = nodesRef.current;
      try {
        if (n) n.master.gain.linearRampToValueAtTime(0.0, n.ctx.currentTime + 0.6);
      } catch (e) {
        /* no-op */
      }
    }
  };

  useEffect(() => {
    return () => {
      if (ctxRef.current) ctxRef.current.close();
    };
  }, []);

  return (
    <button
      onClick={toggle}
      data-testid="audio-toggle"
      data-cursor={on ? "Silenciar" : "Sonido"}
      aria-label={on ? "Desactivar sonido ambiental" : "Activar sonido ambiental"}
      className="fixed bottom-5 left-5 z-[9000] flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/15 hover:border-[#005ce6] px-3 py-2.5 transition-colors group"
    >
      {on ? (
        <Volume2 size={15} className="text-[#005ce6]" />
      ) : (
        <VolumeX size={15} className="text-neutral-400 group-hover:text-white" />
      )}
      <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-neutral-400 group-hover:text-white">
        {on ? "Audio ON" : "Audio OFF"}
      </span>
      {on && (
        <span className="flex items-end gap-[2px] h-3">
          <span className="w-[2px] bg-[#005ce6] animate-[pulse_0.8s_ease-in-out_infinite] h-2" />
          <span className="w-[2px] bg-[#005ce6] animate-[pulse_0.6s_ease-in-out_infinite] h-3" />
          <span className="w-[2px] bg-[#005ce6] animate-[pulse_1s_ease-in-out_infinite] h-1.5" />
        </span>
      )}
    </button>
  );
};
