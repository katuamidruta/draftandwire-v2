import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Services — Draft & Wire",
  description:
    "Eight content and communications services for startups and online businesses. Research-backed writing, press release distribution, SEO, AEO, and more.",
}

const services = [
  {
    number: "01",
    title: "Press Release Writing",
    description:
      "Professionally written press releases in journalist-standard format. AP Style, inverted pyramid structure, no marketing language in the news section. Quotes that sound like real people said them.",
    bestFor: "Product launches, funding announcements, partnerships, milestones, data releases.",
    output: "400–600 words · AP Style · one revision included",
    delivery: "2–3 business days",
  },
  {
    number: "02",
    title: "Press Release Distribution",
    description:
      "Strategic distribution through established wire services, selected for relevance not volume. We match your announcement to the channels where it has the best chance of pickup.",
    bestFor: "Companies wanting media visibility with genuine news value.",
    output: "Distribution report with links and placements",
    delivery: "1–2 business days after approval",
  },
  {
    number: "03",
    title: "SEO Content",
    description:
      "Research-backed long-form articles built to rank in search and genuinely serve readers. No keyword stuffing. No AI slop. We identify real reader intent, assess competition, find gaps, and write something better.",
    bestFor: "SaaS companies building organic traffic, technology businesses targeting informational queries.",
    output: "1,000–3,000 words · H1/H2/H3 structure · internal linking recommendations",
    delivery: "4–6 business days",
  },
  {
    number: "04",
    title: "AEO Content",
    description:
      "Content structured to surface in AI-powered answer engines — ChatGPT, Perplexity, Google AI Overviews, Bing Copilot. The emerging discovery channel your competitors haven't optimized for yet.",
    bestFor: "Companies targeting informational and comparison queries in AI search.",
    output: "Structured Q&A · FAQ schema-ready · concise authoritative answers",
    delivery: "3–5 business days",
  },
  {
    number: "05",
    title: "Research-Based Articles",
    description:
      "Long-form articles built on original research, curated data, or industry intelligence. Designed to earn links, establish authority, and give readers something genuinely worth reading.",
    bestFor: "Companies with proprietary data, founders with genuine insights, teams building topical authority.",
    output: "1,500–4,000 words · original framing and sourcing · formatted for blog or publication",
    delivery: "5–7 business days",
  },
  {
    number: "06",
    title: "Thought Leadership",
    description:
      "Content positioning founders and executives as credible voices in their industry. A specific, defensible point of view. Evidence or experience behind the claim. Not press releases in opinion format.",
    bestFor: "Founders building personal brand, executives targeting media opportunities.",
    output: "LinkedIn articles · guest post drafts · opinion pieces · industry commentary",
    delivery: "3–5 business days",
  },
  {
    number: "07",
    title: "Founder Content",
    description:
      "Ghostwritten posts, articles, and newsletters for founders and operators — in your voice, for your audience. We capture how you think and write so it sounds like you, not an agency.",
    bestFor: "Technical founders with ideas and limited time, bootstrapped operators, indie hackers.",
    output: "LinkedIn posts · long-form articles · newsletter issues",
    delivery: "2–4 business days · available as retainer",
  },
  {
    number: "08",
    title: "Industry Reports",
    description:
      "Original research documents designed to generate press, earn links, and establish authority. Full report, executive summary, data guidance, launch press release, and distribution recommendations included.",
    bestFor: "Companies with access to data, agencies building category leadership.",
    output: "Full research report (PDF) · executive summary · launch press release · distribution plan",
    delivery: "10–15 business days",
  },
]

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
            Eight services.
            <br />
            <span className="text-black/40">One standard.</span>
          </h1>
          <p className="text-xl text-black/50 max-w-xl leading-relaxed">
            Every piece of content must pass one test: would a competent editor publish this?
            If not, we revise until it does.
          </p>
        </div>
      </div>

      {/* Services list */}
      <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          {services.map((service) => (
            <div
              key={service.number}
              className="grid lg:grid-cols-[80px_1fr_280px] gap-8 py-14 border-b border-black/[0.06] group"
            >
              <div>
                <span className="font-mono text-sm text-black/40">{service.number}</span>
              </div>
              <div>
                <h2 className="text-2xl lg:text-3xl font-light mb-4 group-hover:translate-x-2 transition-transform duration-500">
                  {service.title}
                </h2>
                <p className="text-base text-black/55 leading-relaxed mb-4 max-w-2xl">
                  {service.description}
                </p>
                <p className="text-sm text-black/45">
                  <span className="text-black/35">Best for: </span>
                  {service.bestFor}
                </p>
              </div>
              <div className="lg:pt-1">
                <div className="space-y-3">
                  <div>
                    <div className="text-[11px] tracking-widest text-black/40 uppercase mb-1">Output</div>
                    <div className="text-sm text-black/55 leading-relaxed">{service.output}</div>
                  </div>
                  <div>
                    <div className="text-[11px] tracking-widest text-black/40 uppercase mb-1">Timeline</div>
                    <div className="text-sm text-black/55">{service.delivery}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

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
