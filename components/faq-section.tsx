"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "In what format will I receive the ebooks?",
    a: "The ebooks are delivered in high-quality PDF format, optimized for any device.",
  },
  {
    q: "Can I view them on my phone?",
    a: "Yes, you can open them on any smartphone, tablet, or computer with a PDF reader.",
  },
  {
    q: "Do I need hard-to-find ingredients?",
    a: "No. All recipes use common ingredients you can find in most supermarkets.",
  },
  {
    q: "Are the recipes beginner-friendly?",
    a: "Absolutely. They are written step by step and designed for people without advanced cooking experience.",
  },
  {
    q: "Is access immediate?",
    a: "Yes. After completing your purchase, you will receive the download link immediately by email.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3 text-balance">
            Frequently asked questions
          </h2>
          <p className="text-muted-foreground font-sans text-base leading-relaxed">
            We answer your questions before they even come up.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl ring-1 ring-border overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-sans"
                aria-expanded={open === i}
              >
                <span className="font-medium text-foreground text-sm md:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-primary flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-muted-foreground font-sans text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
