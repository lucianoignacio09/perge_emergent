import { VALUE_PROPS } from "../data/demo";

// Propuesta de valor — banda sobria que aterriza "por qué PERGE" antes del
// explorador. Rejilla data-dense de 1px, sin tarjetas redondeadas.
export const ValueProps = () => {
  return (
    <section
      id="propuesta"
      data-testid="value-section"
      className="relative bg-ink border-t border-white/10 py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] tracking-[0.3em] text-brand uppercase mb-4">
              01 / Propuesta de valor
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none max-w-3xl">
              Capacidad operativa existente, puesta a comercializar.
            </h2>
          </div>
          <p className="lg:col-span-4 text-neutral-400 leading-relaxed text-sm">
            PERGE Comercializadora aprovecha una operación que ya funciona para llevar productos técnicos desde su
            origen hasta la faena del cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {VALUE_PROPS.map((v) => (
            <article
              key={v.code}
              data-testid={`value-${v.code}`}
              className="group bg-ink hover:bg-ink-1 transition-colors p-7 md:p-8 flex flex-col min-h-[220px]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-[10px] tracking-widest text-brand">{v.code}</span>
                <span className="w-2 h-2 bg-white/15 group-hover:bg-brand transition-colors" />
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight mb-3">{v.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed mt-auto">{v.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
