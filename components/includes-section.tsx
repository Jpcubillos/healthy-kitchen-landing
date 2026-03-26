import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const ebooks = [
  {
    image: "/ebook-comidas.png",
    badge: "Comidas",
    title: "20 comidas saludables que puedes preparar en 15 minutos",
    description:
      "Recetas prácticas para comer mejor sin gastar mucho tiempo ni dinero.",
    bullets: [
      "20 recetas rápidas",
      "Ingredientes accesibles",
      "Opciones nutritivas",
      "Ideal para rutinas ocupadas",
    ],
  },
  {
    image: "/ebook-postres.png",
    badge: "Postres",
    title: "15 postres saludables fáciles que puedes hacer en 10 minutos",
    description:
      "Postres dulces, rápidos y más equilibrados para disfrutar sin culpa.",
    bullets: [
      "15 recetas fáciles",
      "Dulces en menos de 10 minutos",
      "Ingredientes simples",
      "Alternativas más saludables",
    ],
  },
  {
    image: "",
    badge: "BONUS GRATIS",
    title: "Planificador semanal de comidas",
    description:
      "Organiza desayuno, almuerzo y cena en minutos para dejar de improvisar.",
    bullets: [
      "Vista semanal simple",
      "Te ayuda a mantener consistencia",
      "Ideal para ahorrar tiempo diario",
      "Incluido dentro del pack",
    ],
  },
];

export function IncludesSection() {
  return (
    <section id="includes" className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            ¿Qué incluye el pack?
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Un sistema completo con recetas rapidas y planificacion semanal para facilitar tu alimentacion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ebooks.map((ebook) => (
            <div
              key={ebook.title}
              className="bg-card rounded-2xl shadow-sm ring-1 ring-border overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Cover image */}
              <div className="relative h-52 overflow-hidden bg-secondary/40">
                {ebook.image ? (
                  <Image
                    src={ebook.image}
                    alt={ebook.title}
                    fill
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full p-5 flex items-center justify-center">
                    <div className="w-full max-w-52 rounded-xl bg-background ring-1 ring-border p-4">
                      <p className="text-xs text-muted-foreground font-sans mb-2">Preview semanal</p>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: 21 }).map((_, index) => (
                          <span key={index} className="h-2 rounded bg-primary/20" />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full font-sans">
                  {ebook.badge}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <h3 className="font-serif text-xl text-foreground leading-snug text-pretty">
                  {ebook.title}
                </h3>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">
                  {ebook.description}
                </p>
                <ul className="space-y-2">
                  {ebook.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm font-sans text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground font-sans font-semibold text-base px-8 py-3 shadow-sm hover:opacity-90 transition-opacity"
          >
            Empieza hoy
          </a>
        </div>
      </div>
    </section>
  );
}
