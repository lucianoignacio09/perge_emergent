import { useEffect, useState } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Cursor } from "@/components/Cursor";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { AudioToggle } from "@/components/AudioToggle";
import { Journey } from "@/components/Journey";
import { JourneyStatic } from "@/components/JourneyStatic";
import { ValueProps } from "@/components/ValueProps";
import { SolutionsExplorer } from "@/components/SolutionsExplorer";
import { ProductView } from "@/components/ProductView";
import { Capabilities } from "@/components/Capabilities";
import { CommercialProcess } from "@/components/CommercialProcess";
import { QuoteForm } from "@/components/QuoteForm";
import { Footer } from "@/components/Footer";
import { initPointerTracking } from "@/lib/scrollState";
import { useCapabilities } from "@/lib/useEnvironment";

function App() {
  const [loaded, setLoaded] = useState(false);
  const caps = useCapabilities();

  // Smooth scroll (Lenis) — disabled when reduced motion is requested.
  useEffect(() => {
    initPointerTracking();
    if (caps.reducedMotion) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [caps.reducedMotion]);

  // Reveal on scroll
  useEffect(() => {
    if (!loaded) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loaded]);

  return (
    <div className="App grain bg-ink" id="top">
      <a href="#main" className="skip-link">
        Saltar al contenido
      </a>
      <Loader onDone={() => setLoaded(true)} />
      <Cursor />
      <Navbar />
      <AudioToggle />

      <main id="main" tabIndex={-1}>
        {caps.webgl && !caps.reducedMotion ? <Journey caps={caps} ready={loaded} /> : <JourneyStatic />}
        <ValueProps />
        <SolutionsExplorer caps={caps} />
        <ProductView caps={caps} />
        <Capabilities />
        <CommercialProcess />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
