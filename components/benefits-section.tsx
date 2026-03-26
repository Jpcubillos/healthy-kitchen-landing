import { Clock, ShoppingBasket, Salad, Calendar } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "No vuelves a pensar que cocinar",
    description: "Tienes ideas claras para toda la semana y dejas de improvisar cada dia.",
  },
  {
    icon: ShoppingBasket,
    title: "Comes mejor sin gastar mas dinero",
    description: "Las recetas usan ingredientes accesibles para cuidar tu alimentacion y tu bolsillo.",
  },
  {
    icon: Salad,
    title: "Ahorras tiempo todos los dias",
    description: "Preparas comidas y postres rapidos en minutos, incluso en dias ocupados.",
  },
  {
    icon: Calendar,
    title: "Evitas comer cualquier cosa por falta de tiempo",
    description: "Con un sistema practico, mantienes el enfoque sin depender de opciones de ultimo minuto.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 px-4 bg-secondary/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Beneficios reales para tu dia a dia
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Esto no es solo un recetario. Es una forma simple de comer mejor sin complicarte.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-card rounded-2xl p-6 shadow-sm ring-1 ring-border flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                <b.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-foreground font-sans text-base">{b.title}</h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
