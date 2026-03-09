"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "¿En qué formato recibiré los ebooks?",
    a: "Los ebooks están en formato PDF de alta calidad, optimizados para leerse en cualquier dispositivo.",
  },
  {
    q: "¿Puedo verlos desde el celular?",
    a: "Sí, puedes abrirlos desde cualquier smartphone, tablet o computadora con un lector de PDF.",
  },
  {
    q: "¿Necesito ingredientes difíciles de conseguir?",
    a: "No. Todas las recetas usan ingredientes comunes que encuentras en cualquier supermercado de tu ciudad.",
  },
  {
    q: "¿Las recetas son aptas para principiantes?",
    a: "Absolutamente. Están redactadas paso a paso y pensadas para personas sin experiencia culinaria avanzada.",
  },
  {
    q: "¿El acceso es inmediato?",
    a: "Sí. Después de completar tu compra recibirás el enlace de descarga de inmediato por correo electrónico.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Preguntas frecuentes
          </h2>
          <p className="text-muted-foreground font-sans text-base leading-relaxed">
            Resolvemos tus dudas antes de que las tengas.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl ring-1 ring-border overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-sans"
                aria-expanded={open === i}
              >
                <span className="font-medium text-foreground text-sm md:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-primary flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-muted-foreground font-sans text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
