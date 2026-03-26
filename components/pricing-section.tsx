import { CheckCircle2, Zap } from "lucide-react";

const includes = [
  "Ebook 1: 20 Comidas saludables en 15 minutos",
  "Ebook 2: 15 Postres saludables en 10 minutos",
  "BONUS: Planificador semanal de comidas",
  "Acceso inmediato en formato digital (PDF)",
];

const individualEbooks = [
  {
    title: "20 Comidas Saludables",
    subtitle: "20 recetas rápidas en 15 minutos",
    price: "$6.00",
    label: "Comprar ebook",
    href: "https://pay.hotmart.com/Y104815004V?bid=1773032097318",
  },
  {
    title: "15 Postres Saludables",
    subtitle: "15 postres listos en 10 minutos",
    price: "$6.00",
    label: "Comprar ebook",
    href: "https://pay.hotmart.com/M104815043M?bid=1773032549603",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 bg-secondary/40">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Obtén el pack completo
          </h2>
          <p className="text-muted-foreground font-sans text-base leading-relaxed">
            Una sola inversion para transformar tu alimentacion diaria.
          </p>
        </div>

        <div className="bg-card rounded-3xl shadow-xl ring-2 ring-primary/30 overflow-hidden">
          {/* Top banner */}
          <div className="bg-primary px-8 py-4 flex items-center justify-between">
            <span className="text-primary-foreground font-semibold font-sans text-sm tracking-wide uppercase">
              Oferta especial por tiempo limitado
            </span>
            <Zap className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
          </div>

          <div className="p-8 flex flex-col gap-6">
            {/* Title */}
            <h3 className="font-serif text-2xl text-foreground">
              Healthy Kitchen Pack
            </h3>

            {/* Includes list */}
            <ul className="space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-sans text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Price */}
            <div className="flex items-end gap-3 pt-2">
              <span className="font-serif text-5xl text-foreground">$11.99</span>
              <div className="flex flex-col pb-1">
                <span className="text-muted-foreground font-sans text-sm line-through">$22 USD</span>
                <span className="text-primary font-semibold font-sans text-sm">USD</span>
              </div>
            </div>
            <p className="text-sm font-sans text-muted-foreground -mt-2">
              Menos de lo que cuesta una comida rapida.
            </p>

            {/* CTA */}
            <a
              href="https://pay.hotmart.com/E104814584R?bid=1773030880193"
              className="w-full inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-full text-base shadow-md hover:opacity-90 transition-opacity font-sans"
            >
              Quiero mi pack ahora
            </a>

            <p className="text-center text-xs text-muted-foreground font-sans">
              Acceso inmediato tras la compra · Pago seguro
            </p>
          </div>
        </div>

        {/* Individual ebooks — secondary options */}
        <div className="mt-12 text-center mb-4">
          <p className="text-sm text-muted-foreground font-sans">
          <strong className="text-foreground">¿Prefieres solo uno? También disponibles por separado.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {individualEbooks.map((ebook) => (
            <div
              key={ebook.title}
              className="bg-card rounded-2xl border border-border p-5 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icont.png" alt="" aria-hidden="true" className="w-13 h-7 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-base text-foreground leading-tight">
                    {ebook.title}
                  </h4>
                  <p className="text-xs text-muted-foreground font-sans mt-0.5">
                    {ebook.subtitle}
                  </p>
                </div>
              </div>

              <span className="font-serif text-2xl text-foreground">{ebook.price}</span>

              <a
                href={ebook.href}
                className="w-full inline-flex items-center justify-center border border-primary text-primary font-semibold px-4 py-2 rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors font-sans"
              >
                Empieza hoy
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
