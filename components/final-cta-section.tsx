export function FinalCtaSection() {
  return (
    <section className="py-24 px-4 bg-primary/10">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        {/* Decorative leaf divider */}
        <span className="text-primary text-3xl select-none" aria-hidden="true">
          🌿
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-foreground leading-tight text-balance">
          Start eating better today in a simple way
        </h2>
        <p className="text-muted-foreground font-sans text-base md:text-lg max-w-lg leading-relaxed text-pretty">
          Get the Healthy Kitchen Pack and discover quick, practical, and delicious recipes
          for your everyday life.
        </p>
        <a
          href="#pricing"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold px-10 py-4 rounded-full text-base shadow-md hover:opacity-90 transition-opacity font-sans mt-2"
        >
          I want to eat better
        </a>
        <p className="text-xs text-muted-foreground font-sans">
          Instant access · Digital format · Secure checkout
        </p>
      </div>
    </section>
  );
}
