import { XCircle, CheckCircle2 } from "lucide-react";

const problems = [
  "No tengo tiempo para cocinar",
  "No sé qué recetas saludables hacer",
  "Quiero comer mejor sin gastar demasiado",
  "Me gustan los postres pero quiero opciones más equilibradas",
];

const solutions = [
  "Recetas listas en minutos",
  "Preparaciones simples y guiadas",
  "Ingredientes comunes y económicos",
  "Opciones dulces y saladas en un solo pack",
];

export function ProblemSolutionSection() {
  return (
    <section className="py-20 px-4 bg-secondary/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            ¿Te identificas con algo de esto?
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            El Healthy Kitchen Pack está pensado exactamente para ti.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Problems */}
          <div className="bg-card rounded-2xl p-7 shadow-sm ring-1 ring-border">
            <div className="flex items-center gap-2 mb-5">
              <XCircle className="w-5 h-5 text-destructive" aria-hidden="true" />
              <h3 className="font-semibold text-foreground font-sans text-base">El problema</h3>
            </div>
            <ul className="space-y-3">
              {problems.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm font-sans text-muted-foreground leading-relaxed">
                  <span className="mt-0.5 w-4 h-4 flex-shrink-0 rounded-full border border-destructive/40 bg-destructive/10 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive/60" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="bg-primary/10 rounded-2xl p-7 shadow-sm ring-1 ring-primary/20">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-semibold text-foreground font-sans text-base">La solución</h3>
            </div>
            <ul className="space-y-3">
              {solutions.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm font-sans text-foreground leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
