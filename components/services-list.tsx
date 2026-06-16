"use client"

import { useRef, useState, useEffect } from "react"
import { ArrowUpRight, Clock } from "lucide-react"

type Service = {
  number: string
  title: string
  description: string
  bestFor: string
  output: string
  delivery: string
}

const services: Service[] = [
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
    output: "Distribution report · links & placements",
    delivery: "1–2 business days after approval",
  },
  {
    number: "03",
    title: "SEO Content",
    description:
      "Research-backed long-form articles built to rank in search and genuinely serve readers. No keyword stuffing. No AI slop. We identify real reader intent, assess competition, find gaps, and write something better.",
    bestFor: "SaaS companies building organic traffic, technology businesses targeting informational queries.",
    output: "1,000–3,000 words · H1/H2/H3 structure · internal linking",
    delivery: "4–6 business days",
  },
  {
    number: "04",
    title: "AEO Content",
    description:
      "Content structured to surface in AI-powered answer engines — ChatGPT, Perplexity, Google AI Overviews, Bing Copilot. The emerging discovery channel your competitors haven't optimized for yet.",
    bestFor: "Companies targeting informational and comparison queries in AI search.",
    output: "Structured Q&A · FAQ schema-ready · concise answers",
    delivery: "3–5 business days",
  },
  {
    number: "05",
    title: "Research-Based Articles",
    description:
      "Long-form articles built on original research, curated data, or industry intelligence. Designed to earn links, establish authority, and give readers something genuinely worth reading.",
    bestFor: "Companies with proprietary data, founders with genuine insights, teams building topical authority.",
    output: "1,500–4,000 words · original framing & sourcing",
    delivery: "5–7 business days",
  },
  {
    number: "06",
    title: "Thought Leadership",
    description:
      "Content positioning founders and executives as credible voices in their industry. A specific, defensible point of view. Evidence or experience behind the claim. Not press releases in opinion format.",
    bestFor: "Founders building personal brand, executives targeting media opportunities.",
    output: "LinkedIn articles · guest posts · opinion pieces",
    delivery: "3–5 business days",
  },
  {
    number: "07",
    title: "Founder Content",
    description:
      "Ghostwritten posts, articles, and newsletters for founders and operators — in your voice, for your audience. We capture how you think and write so it sounds like you, not an agency.",
    bestFor: "Technical founders with ideas and limited time, bootstrapped operators, indie hackers.",
    output: "LinkedIn posts · long-form articles · newsletters",
    delivery: "2–4 business days · retainer available",
  },
  {
    number: "08",
    title: "Industry Reports",
    description:
      "Original research documents designed to generate press, earn links, and establish authority. Full report, executive summary, data guidance, launch press release, and distribution recommendations included.",
    bestFor: "Companies with access to data, agencies building category leadership.",
    output: "Full PDF report · executive summary · launch release",
    delivery: "10–15 business days",
  },
]

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="group border-b border-black/[0.06]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.6s ease ${Math.min(index, 4) * 70}ms, transform 0.6s ease ${Math.min(index, 4) * 70}ms`,
      }}
    >
      <div className="grid lg:grid-cols-[auto_1fr] gap-5 lg:gap-12 py-12 px-4 lg:px-6 -mx-4 lg:-mx-6 rounded-2xl transition-colors duration-300 group-hover:bg-black/[0.015]">
        {/* Ghost number */}
        <div className="text-4xl lg:text-6xl font-extralight text-black/15 leading-none tabular-nums select-none">
          {service.number}
        </div>

        <div>
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-2xl lg:text-3xl font-light tracking-tight group-hover:translate-x-1.5 transition-transform duration-500">
              {service.title}
            </h2>
            <ArrowUpRight className="w-5 h-5 text-black/30 shrink-0 mt-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
          </div>

          <p className="text-base text-black/55 leading-relaxed mt-4 max-w-2xl">
            {service.description}
          </p>

          <p className="text-sm text-black/45 mt-4 max-w-2xl">
            <span className="text-black/35">Best for — </span>
            {service.bestFor}
          </p>

          {/* Meta as flowing tags */}
          <div className="flex flex-wrap items-center gap-2 mt-6">
            {service.output.split(" · ").map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/[0.09] px-3 py-1 text-xs text-black/55"
              >
                {tag}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] px-3 py-1 text-xs text-black/60">
              <Clock className="w-3 h-3" strokeWidth={1.75} />
              {service.delivery}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ServicesList() {
  return (
    <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        {services.map((service, i) => (
          <ServiceRow key={service.number} service={service} index={i} />
        ))}
      </div>
    </div>
  )
}
