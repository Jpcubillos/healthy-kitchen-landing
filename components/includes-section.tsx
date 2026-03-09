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
            Dos ebooks digitales llenos de recetas prácticas y deliciosas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {ebooks.map((ebook) => (
            <div
              key={ebook.title}
              className="bg-card rounded-2xl shadow-sm ring-1 ring-border overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Cover image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={ebook.image}
                  alt={ebook.title}
                  fill
                  className="object-cover object-top"
                />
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
      </div>
    </section>
  );
}
