import { Users, FileText, Sprout } from "lucide-react";

const trustItems = [
  {
    icon: Users,
    title: "Designed for real people",
    description:
      "Built for real routines. No extra free time or chef skills needed. Just the desire to eat better.",
  },
  {
    icon: FileText,
    title: "Digital, practical, and easy format",
    description:
      "Access it from your phone, tablet, or computer. Always available when you need it.",
  },
  {
    icon: Sprout,
    title: "Ideal for getting started with ease",
    description:
      "Step-by-step recipes with ingredients you already know. No complicated nutrition jargon.",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 rounded-2xl bg-primary/10 ring-1 ring-primary/20 px-6 py-4 text-center">
          <p className="font-sans text-sm md:text-base text-foreground">
            Over <strong className="text-primary">100 people</strong> have already downloaded the Healthy Kitchen Pack.
          </p>
        </div>

        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Confidence to take action today
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            A practical digital pack that is clear and easy to apply from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl p-7 text-center shadow-sm ring-1 ring-border hover:shadow-md transition-shadow flex flex-col items-center gap-4"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-foreground font-sans text-base text-balance">
                {item.title}
              </h3>
              <p className="text-muted-foreground font-sans text-sm leading-relaxed text-pretty">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
