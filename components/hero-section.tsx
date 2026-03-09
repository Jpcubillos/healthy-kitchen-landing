"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";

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
          Come mejor sin pasar horas en la cocina
        </h1>

        {/* Subheadline */}
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-sans text-pretty">
          Come mejor sin pasar horas en la cocina con el {" "}
          <strong className="text-foreground">Healthy Kitchen Pack</strong>: 2 ebooks digitales con 35 recetas rápidas, saludables y fáciles para tu día a día.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-full text-base shadow-md hover:opacity-90 transition-opacity font-sans"
          >
            Comprar ahora
          </a>
          <a
            href="#includes"
            className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-semibold px-8 py-4 rounded-full text-base hover:bg-secondary transition-colors font-sans"
          >
            Ver lo que incluye <ArrowDown className="w-4 h-4" />
          </a>
        </div>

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
              alt="Ebook: 15000 postres saludables fáciles que puedes hacer en 10 minutos"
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
