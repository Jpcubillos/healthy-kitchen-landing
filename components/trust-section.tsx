import { Users, FileText, Sprout } from "lucide-react";

const trustItems = [
  {
    icon: Users,
    title: "Diseñado para personas reales",
    description:
      "Con rutinas reales. Sin tiempo libre ni habilidades de chef. Solo ganas de comer mejor.",
  },
  {
    icon: FileText,
    title: "Formato digital, práctico y fácil",
    description:
      "Accede desde tu celular, tablet o computadora. Siempre disponible cuando lo necesitas.",
  },
  {
    icon: Sprout,
    title: "Ideal para empezar sin complicaciones",
    description:
      "Recetas paso a paso con ingredientes que ya conoces. Sin jerga de nutricionista.",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 rounded-2xl bg-primary/10 ring-1 ring-primary/20 px-6 py-4 text-center">
          <p className="font-sans text-sm md:text-base text-foreground">
            Mas de <strong className="text-primary">100 personas</strong> ya descargaron el Healthy Kitchen Pack.
          </p>
        </div>

        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Confianza para tomar accion hoy
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Un pack digital practico, claro y facil de aplicar desde el primer dia.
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
