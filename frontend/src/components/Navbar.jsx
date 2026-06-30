import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#operacion", label: "Operación" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#producto", label: "Producto" },
  { href: "#capacidades", label: "Capacidades" },
  { href: "#contacto", label: "Contacto" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 w-full z-[9000] transition-all duration-500 ${
        scrolled ? "bg-black/70 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1600px] mx-auto flex items-center justify-between py-4 px-4 md:px-8 lg:px-12">
        <a href="#top" onClick={(e) => go(e, "#top")} data-cursor="Inicio" data-testid="nav-logo">
          <Logo size={34} />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              data-testid={`nav-link-${l.href.slice(1)}`}
              className="link-underline font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(e) => go(e, "#contacto")}
            data-cursor="Cotizar"
            data-testid="nav-cta"
            className="bg-[#005ce6] hover:bg-[#004bbf] text-white font-mono text-[11px] tracking-[0.15em] uppercase px-5 py-2.5 transition-colors"
          >
            Solicitar cotización
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          data-testid="nav-mobile-toggle"
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="font-mono text-sm tracking-widest uppercase text-neutral-300"
              data-testid={`nav-mobile-link-${l.href.slice(1)}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(e) => go(e, "#contacto")}
            className="bg-[#005ce6] text-white font-mono text-xs tracking-widest uppercase px-5 py-3 text-center mt-2"
            data-testid="nav-mobile-cta"
          >
            Solicitar cotización
          </a>
        </div>
      )}
    </header>
  );
};
