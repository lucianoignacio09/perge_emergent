import { useEffect, useState } from "react";

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function detectWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (e) {
    return false;
  }
}

// Returns capability flags used to scale the experience.
export function useCapabilities() {
  const [caps, setCaps] = useState(() => ({
    webgl: true,
    reducedMotion: false,
    mobile: false,
  }));

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    const update = () =>
      setCaps({
        webgl: detectWebGL(),
        reducedMotion: prefersReducedMotion(),
        mobile: mql.matches,
      });
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return caps;
}

// IntersectionObserver hook to mount/animate canvases only when visible.
export function useInView(ref, rootMargin = "200px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
