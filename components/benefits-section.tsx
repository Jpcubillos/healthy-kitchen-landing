import { Clock, ShoppingBasket, Salad, Calendar } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "You stop wondering what to cook",
    description: "You get clear ideas for the whole week and stop improvising every day.",
  },
  {
    icon: ShoppingBasket,
    title: "Eat better without spending more",
    description: "Recipes use affordable ingredients to support your health and your budget.",
  },
  {
    icon: Salad,
    title: "Save time every day",
    description: "Make quick meals and desserts in minutes, even on busy days.",
  },
  {
    icon: Calendar,
    title: "Avoid random meals when you're short on time",
    description: "With a practical system, you stay on track without relying on last-minute choices.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 px-4 bg-secondary/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Real benefits for your everyday life
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            This is more than a recipe book. It's a simple way to eat better without stress.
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
