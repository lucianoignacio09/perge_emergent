import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Logo size={38} />
            <p className="text-neutral-500 text-sm leading-relaxed mt-5 max-w-sm">
              Unidad conceptual que conecta una necesidad comercial con abastecimiento, importación, almacenamiento y entrega.
            </p>
            <p className="font-mono text-[10px] text-neutral-600 mt-5 leading-relaxed">
              Experiencia web demostrativa. El contenido, categorías, productos y especificaciones son conceptuales y no constituyen afirmaciones verificadas sobre PERGE.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-8">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-4">Operación</div>
            <ul className="space-y-2.5">
              {[
                ["Soluciones", "#soluciones"],
                ["Producto", "#producto"],
                ["Capacidades", "#capacidades"],
                ["Contacto", "#contacto"],
              ].map(([l, h]) => (
                <li key={h}>
                  <a
                    href={h}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(h)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="link-underline text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-4">Estado</div>
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" /> Demo activa
            </div>
            <div className="font-mono text-[10px] text-neutral-600 mt-4">
              33.5969° S<br />70.6990° W
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-14 pt-8 border-t border-white/10">
          <div className="font-mono text-[10px] tracking-widest text-neutral-600 uppercase">
            © {new Date().getFullYear()} PERGE Comercializadora · Concepto
          </div>
          <div className="font-mono text-[10px] tracking-widest text-neutral-600 uppercase">
            De la necesidad al destino
          </div>
        </div>
      </div>
    </footer>
  );
};
