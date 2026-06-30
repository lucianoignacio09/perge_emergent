import { useState } from "react";
import { Check, Upload, Send, Phone, ArrowUpRight } from "lucide-react";

const REQ_TYPES = ["Cotización", "Requerimiento técnico", "Producto a medida", "Abastecimiento recurrente"];
const CATEGORIES = ["Equipamiento técnico", "Soluciones industriales", "Infraestructura y operación", "Productos configurables", "Abastecimiento especializado"];
const CONTACT_PREF = ["Correo", "Teléfono", "Videollamada"];

const Field = ({ label, children }) => (
  <div className="flex flex-col">
    <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-neutral-500 mb-2">{label}</label>
    {children}
  </div>
);

const inputCls =
  "bg-[#0e0e0e] border border-white/10 text-white focus:border-[#005ce6] focus:outline-none focus:ring-1 focus:ring-[#005ce6] px-4 py-3 placeholder:text-neutral-600 text-sm transition-all w-full";

export const QuoteForm = () => {
  const [form, setForm] = useState({
    nombre: "",
    empresa: "",
    correo: "",
    telefono: "",
    tipo: REQ_TYPES[0],
    categoria: CATEGORIES[0],
    descripcion: "",
    archivo: "",
    preferencia: CONTACT_PREF[0],
  });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.correo || !form.descripcion) {
      setErr("Completa nombre, correo y descripción del requerimiento.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.correo)) {
      setErr("Ingresa un correo electrónico válido.");
      return;
    }
    setErr("");
    setSent(true);
  };

  return (
    <section
      id="contacto"
      data-testid="quote-section"
      className="relative bg-[#0c0c0c] border-t border-white/10 py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left intro */}
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.3em] text-[#005ce6] uppercase mb-4">
              05 / Conversión
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter leading-none mb-6">
              De la consulta a la operación.
            </h2>
            <p className="text-neutral-400 leading-relaxed mb-8">
              Plantea tu requerimiento y lo transformamos en una solución coordinada: abastecimiento, importación, bodegaje y entrega.
            </p>

            <div className="space-y-px bg-white/10 border border-white/10">
              <button
                onClick={() => document.querySelector("#contacto-form")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Cotizar"
                data-testid="cta-solicitar"
                className="w-full bg-[#0a0a0a] hover:bg-[#141414] transition-colors flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm">Solicitar cotización</span>
                <Send size={14} className="text-[#005ce6]" />
              </button>
              <button
                onClick={() => document.querySelector("#contacto-form")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Enviar"
                data-testid="cta-requerimiento"
                className="w-full bg-[#0a0a0a] hover:bg-[#141414] transition-colors flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm">Enviar requerimiento técnico</span>
                <ArrowUpRight size={14} className="text-[#005ce6]" />
              </button>
              <button
                onClick={() => document.querySelector("#contacto-form")?.scrollIntoView({ behavior: "smooth" })}
                data-cursor="Contactar"
                data-testid="cta-ejecutivo"
                className="w-full bg-[#0a0a0a] hover:bg-[#141414] transition-colors flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm">Hablar con un ejecutivo</span>
                <Phone size={14} className="text-[#005ce6]" />
              </button>
            </div>

            <p className="font-mono text-[10px] text-neutral-600 mt-6 leading-relaxed border-l border-[#005ce6]/40 pl-3">
              DEMOSTRACIÓN · Este formulario no está conectado a un backend. Los datos no se envían ni se almacenan.
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-8" id="contacto-form">
            {sent ? (
              <div
                data-testid="quote-success"
                className="border border-[#005ce6]/40 bg-[#0a0a0a] p-10 md:p-14 h-full flex flex-col items-start justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#005ce6]/15 border border-[#005ce6] flex items-center justify-center mb-6">
                  <Check size={22} className="text-[#005ce6]" />
                </div>
                <h3 className="font-display text-3xl font-bold tracking-tight mb-3">Requerimiento registrado (demo)</h3>
                <p className="text-neutral-400 max-w-md mb-2">
                  Gracias, <span className="text-white">{form.nombre}</span>. En una versión productiva, tu {form.tipo.toLowerCase()} sobre <span className="text-white">{form.categoria}</span> sería enviado al equipo comercial.
                </p>
                <p className="font-mono text-[10px] text-neutral-600 mb-8">
                  Esta es una confirmación simulada. No se ha enviado información real.
                </p>
                <button
                  onClick={() => setSent(false)}
                  data-testid="quote-reset"
                  className="border border-white/20 hover:border-white/50 text-white font-mono text-[11px] tracking-widest uppercase px-6 py-3 transition-colors"
                >
                  Enviar otro requerimiento
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="border border-white/10 bg-[#0a0a0a] p-6 md:p-10" data-testid="quote-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Nombre *">
                    <input className={inputCls} value={form.nombre} onChange={set("nombre")} placeholder="Tu nombre" data-testid="field-nombre" />
                  </Field>
                  <Field label="Empresa">
                    <input className={inputCls} value={form.empresa} onChange={set("empresa")} placeholder="Nombre empresa" data-testid="field-empresa" />
                  </Field>
                  <Field label="Correo electrónico *">
                    <input className={inputCls} value={form.correo} onChange={set("correo")} placeholder="tu@correo.com" type="email" data-testid="field-correo" />
                  </Field>
                  <Field label="Teléfono">
                    <input className={inputCls} value={form.telefono} onChange={set("telefono")} placeholder="+56 9 XXXX XXXX" data-testid="field-telefono" />
                  </Field>
                  <Field label="Tipo de requerimiento">
                    <select className={inputCls} value={form.tipo} onChange={set("tipo")} data-testid="field-tipo">
                      {REQ_TYPES.map((t) => <option key={t} className="bg-[#0e0e0e]">{t}</option>)}
                    </select>
                  </Field>
                  <Field label="Categoría de interés">
                    <select className={inputCls} value={form.categoria} onChange={set("categoria")} data-testid="field-categoria">
                      {CATEGORIES.map((t) => <option key={t} className="bg-[#0e0e0e]">{t}</option>)}
                    </select>
                  </Field>
                </div>

                <div className="mt-5">
                  <Field label="Descripción de la necesidad *">
                    <textarea className={`${inputCls} min-h-[120px] resize-y`} value={form.descripcion} onChange={set("descripcion")} placeholder="Describe el producto, requerimiento técnico o problema a resolver…" data-testid="field-descripcion" />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                  <Field label="Archivo adjunto (conceptual)">
                    <label className={`${inputCls} flex items-center gap-2 cursor-pointer text-neutral-500`} data-cursor="Adjuntar">
                      <Upload size={14} />
                      <span className="truncate">{form.archivo || "Seleccionar archivo…"}</span>
                      <input type="file" className="hidden" onChange={(e) => setForm((f) => ({ ...f, archivo: e.target.files?.[0]?.name || "" }))} data-testid="field-archivo" />
                    </label>
                  </Field>
                  <Field label="Preferencia de contacto">
                    <div className="flex gap-2">
                      {CONTACT_PREF.map((p) => (
                        <button
                          type="button"
                          key={p}
                          onClick={() => setForm((f) => ({ ...f, preferencia: p }))}
                          data-testid={`pref-${p}`}
                          className={`flex-1 font-mono text-[10px] tracking-wider uppercase py-3 border transition-all ${
                            form.preferencia === p ? "border-[#005ce6] text-white bg-[#005ce6]/10" : "border-white/15 text-neutral-500 hover:border-white/40"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </Field>
                </div>

                {err && (
                  <p className="text-red-400 text-sm mt-5 font-mono" data-testid="quote-error">{err}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button type="submit" data-cursor="Enviar" data-testid="quote-submit" className="flex-1 bg-[#005ce6] hover:bg-[#004bbf] text-white font-mono text-[11px] tracking-widest uppercase py-4 flex items-center justify-center gap-2 transition-colors">
                    Solicitar cotización <Send size={14} />
                  </button>
                  <button type="submit" data-testid="quote-submit-tech" className="flex-1 border border-white/20 hover:border-white/50 text-white font-mono text-[11px] tracking-widest uppercase py-4 transition-colors">
                    Enviar requerimiento técnico
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
