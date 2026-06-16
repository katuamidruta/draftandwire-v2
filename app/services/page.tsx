import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ServicesList } from "@/components/services-list"
import { RevealText } from "@/components/reveal-text"

export const metadata: Metadata = {
  title: "Services — Draft & Wire",
  description:
    "Eight content and communications services for startups and online businesses. Research-backed writing, press release distribution, SEO, AEO, and more.",
}

export default function ServicesPage() {
  return (
    <main className="pt-32">
      {/* Header */}
      <div className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-6xl mx-auto">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-6">
            <span className="w-8 h-px bg-black/30" />
            SERVICES
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[0.95] mb-8">
            <RevealText as="span" className="block">Eight services.</RevealText>
            <RevealText as="span" className="block text-black/40" delay={120}>
              One standard.
            </RevealText>
          </h1>
          <p className="text-xl text-black/50 max-w-xl leading-relaxed">
            Every piece of content must pass one test: would a competent editor publish this?
            If not, we revise until it does.
          </p>
        </div>
      </div>

      {/* Services list */}
      <ServicesList />

      {/* Bottom CTA */}
      <div className="px-6 md:px-12 lg:px-20 py-32">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-3">
              Not sure what you need?
            </h2>
            <p className="text-black/50">
              Tell us your goal. We&apos;ll recommend the right service.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center bg-[#111] text-white rounded-full px-8 h-14 text-base hover:bg-[#333] transition-colors group shrink-0"
          >
            Get a Quote
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  )
}
