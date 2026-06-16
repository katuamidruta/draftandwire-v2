import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { HowItWorks } from "@/components/how-it-works"
import { BentoSection } from "@/components/bento-section"
import { DistributionMarquee } from "@/components/distribution-marquee"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <BentoSection />
      <DistributionMarquee />
      <FAQSection />
      <CTASection />
    </main>
  )
}
