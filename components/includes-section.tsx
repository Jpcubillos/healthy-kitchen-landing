import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const ebooks = [
  {
    image: "/ebook-comidas.png",
    badge: "Meals",
    title: "20 healthy meals you can prepare in 15 minutes",
    description:
      "Practical recipes to eat better without spending too much time or money.",
    bullets: [
      "20 quick recipes",
      "Accessible ingredients",
      "Nutritious options",
      "Perfect for busy routines",
    ],
  },
  {
    image: "/ebook-postres.png",
    badge: "Desserts",
    title: "15 easy healthy desserts you can make in 10 minutes",
    description:
      "Sweet, quick, and more balanced desserts to enjoy without guilt.",
    bullets: [
      "15 easy recipes",
      "Desserts in under 10 minutes",
      "Simple ingredients",
      "Healthier alternatives",
    ],
  },
  {
    image: "/BonusPreview.png",
    badge: "FREE BONUS",
    title: "Weekly meal planner",
    description:
      "Organize breakfast, lunch, and dinner in minutes so you can stop improvising.",
    bullets: [
      "Simple weekly view",
      "Helps you stay consistent",
      "Great for saving time every day",
      "Included in the pack",
    ],
  },
];

export function IncludesSection() {
  return (
    <section id="includes" className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            What's included in the pack?
          </h2>
          <p className="text-muted-foreground font-sans text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            A complete system with quick recipes and weekly planning to make healthy eating easier.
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
                      <p className="text-xs text-muted-foreground font-sans mb-2">Weekly preview</p>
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
            Start today
          </a>
        </div>
      </div>
    </section>
  );
}
