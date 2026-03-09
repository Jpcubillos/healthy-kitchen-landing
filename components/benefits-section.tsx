import { Clock, ShoppingBasket, Salad, Calendar } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Recetas rápidas",
    description: "Comidas y postres listos en 10 a 15 minutos. Sin procesos complicados.",
  },
  {
    icon: ShoppingBasket,
    title: "Ingredientes simples",
    description: "Todo lo que necesitas lo encuentras en cualquier supermercado.",
  },
  {
    icon: Salad,
    title: "Opciones más saludables",
    description: "Versiones más equilibradas de tus comidas y postres favoritos.",
  },
  {
    icon: Calendar,
    title: "Ideal para días ocupados",
    description: "Diseñado para personas con rutinas activas que quieren comer bien.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 px-4 bg-secondary/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            ¿Por qué el Healthy Kitchen Pack?
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Todo lo que necesitas para empezar a comer mejor, sin complicaciones.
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
