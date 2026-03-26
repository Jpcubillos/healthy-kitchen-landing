export function FinalCtaSection() {
  return (
    <section className="py-24 px-4 bg-primary/10">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        {/* Decorative leaf divider */}
        <span className="text-primary text-3xl select-none" aria-hidden="true">
          🌿
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-foreground leading-tight text-balance">
          Empieza hoy a comer mejor de forma simple
        </h2>
        <p className="text-muted-foreground font-sans text-base md:text-lg max-w-lg leading-relaxed text-pretty">
          Obtén el Healthy Kitchen Pack y descubre recetas rápidas, prácticas y deliciosas
          para tu día a día.
        </p>
        <a
          href="#pricing"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold px-10 py-4 rounded-full text-base shadow-md hover:opacity-90 transition-opacity font-sans mt-2"
        >
          Quiero comer mejor
        </a>
        <p className="text-xs text-muted-foreground font-sans">
          Acceso inmediato · Formato digital · Pago seguro
        </p>
      </div>
    </section>
  );
}
