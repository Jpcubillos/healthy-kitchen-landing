"use client";

import Image from "next/image";
import { ArrowDown, CalendarDays, CheckCircle2 } from "lucide-react";

const heroBullets = [
  "Listo en minutos",
  "Ingredientes simples",
  "Incluye planificador semanal GRATIS",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-10 pb-20 px-4">
      {/* Decorative soft circle */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "oklch(0.72 0.12 145)" }}
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto text-center">

        <div className="mb-6 flex justify-center">
          <img
            src="/icont.png"
            alt="Healthy Kitchen Series"
            className="h-50 w-auto"
          />
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight text-balance mb-5">
          Come saludable todos los dias sin perder tiempo en la cocina
        </h1>

        {/* Subheadline */}
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-sans text-pretty">
          35 recetas rapidas + planificador semanal para organizar tu alimentacion sin esfuerzo.
        </p>

        <ul className="max-w-xl mx-auto mb-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          {heroBullets.map((bullet) => (
            <li
              key={bullet}
              className="rounded-xl bg-card ring-1 ring-border px-4 py-3 flex items-center gap-2 text-sm font-sans text-foreground"
            >
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>

        <div className="max-w-2xl mx-auto mb-10 rounded-2xl bg-primary/10 ring-1 ring-primary/20 px-4 py-4 flex flex-col sm:flex-row items-center gap-4 text-left">
          <div className="w-full sm:w-auto rounded-xl bg-background ring-1 ring-border p-3 min-w-52">
            <p className="font-sans text-xs text-muted-foreground mb-2">Preview del bonus</p>
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <div className="flex items-center justify-between text-xs font-sans text-foreground mb-2">
                <span>Planificador semanal</span>
                <CalendarDays className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 14 }).map((_, index) => (
                  <span key={index} className="h-2 rounded bg-primary/20" />
                ))}
              </div>
            </div>
          </div>
          <div className="text-left">
            <p className="font-sans text-xs font-semibold tracking-wide uppercase text-primary mb-1">
              Incluye GRATIS
            </p>
            <p className="font-sans text-base text-foreground leading-relaxed">
              Planificador semanal de comidas para dejar de improvisar y organizar tus dias en minutos.
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-full text-base shadow-md hover:opacity-90 transition-opacity font-sans"
          >
            Quiero mi pack ahora
          </a>
          <a
            href="#includes"
            className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-semibold px-8 py-4 rounded-full text-base hover:bg-secondary transition-colors font-sans"
          >
            Quiero comer mejor <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        <p className="text-sm text-muted-foreground font-sans mb-8">
          Mas de 100 personas ya descargaron el pack.
        </p>

        {/* Ebook Mockups */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {/* Ebook 1 */}
          <div className="group relative w-64 rounded-2xl overflow-hidden shadow-xl ring-1 ring-border transition-transform hover:-translate-y-1 duration-300">
            <Image
              src="/ebook-comidas.png"
              alt="Ebook: 20 comidas saludables que puedes preparar en 15 minutos"
              width={384}
              height={512}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-foreground/70 backdrop-blur-sm text-primary-foreground text-xs font-semibold text-center py-2 px-3 font-sans">
              20 Comidas · 15 minutos
            </div>
          </div>

          {/* Ebook 2 */}
          <div className="group relative w-64 rounded-2xl overflow-hidden shadow-xl ring-1 ring-border transition-transform hover:-translate-y-1 duration-300">
            <Image
              src="/ebook-postres.png"
              alt="Ebook: 15 postres saludables faciles que puedes hacer en 10 minutos"
              width={384}
              height={512}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-foreground/70 backdrop-blur-sm text-primary-foreground text-xs font-semibold text-center py-2 px-3 font-sans">
              15 Postres · 10 minutos
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
