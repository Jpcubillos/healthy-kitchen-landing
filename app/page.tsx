import { HeroSection } from "@/components/hero-section";
import { BenefitsSection } from "@/components/benefits-section";
import { IncludesSection } from "@/components/includes-section";
import { ProblemSolutionSection } from "@/components/problem-solution-section";
import { TrustSection } from "@/components/trust-section";
import { PricingSection } from "@/components/pricing-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";

export default function HealthyKitchenPage() {
  return (
    <main>
      <HeroSection />
      <BenefitsSection />
      <IncludesSection />
      <ProblemSolutionSection />
      <TrustSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </main>
  );
}
