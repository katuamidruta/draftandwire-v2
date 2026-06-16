"use client"

import { useRef, useState, useEffect } from "react"

const services = [
  {
    number: "01",
    title: "Press Release Writing",
    description:
      "Professionally written releases that communicate your announcement with clarity and journalistic precision. AP Style. Inverted pyramid. No marketing language in the news section.",
    detail: "Best for: Product launches, funding announcements, partnerships, milestones.",
  },
  {
    number: "02",
    title: "Press Release Distribution",
    description:
      "Strategic distribution through established wire services — selected for relevance, not volume. We choose the channels that match your announcement.",
    detail: "Channels: PR Newswire, Business Wire, Globe Newswire, EIN Presswire.",
  },
  {
    number: "03",
    title: "SEO Content",
    description:
      "Research-backed long-form articles built to rank in search and genuinely serve readers. No keyword stuffing. No AI slop. Real research, real value.",
    detail: "Best for: SaaS companies building organic traffic, technology businesses.",
  },
  {
    number: "04",
    title: "AEO Content",
    description:
      "Content structured to surface in AI-powered answer engines — ChatGPT, Perplexity, Google AI Overviews, Bing Copilot. The emerging discovery channel.",
    detail: "Best for: Companies targeting informational and comparison queries.",
  },
  {
    number: "05",
    title: "Research-Based Articles",
    description:
      "Long-form articles built on original research, curated data, or industry intelligence — designed to earn links and establish authority in your category.",
    detail: "Best for: Companies with proprietary data, founders with genuine insights.",
  },
  {
    number: "06",
    title: "Thought Leadership",
    description:
      "Content positioning founders and executives as credible voices. A specific, defensible point of view. Evidence behind the claim. Not press releases in opinion format.",
    detail: "Formats: LinkedIn articles, guest posts, opinion pieces, industry commentary.",
  },
  {
    number: "07",
    title: "Founder Content",
    description:
      "Ghostwritten posts, articles, and newsletters for founders — in your voice, for your audience. Available as one-time projects or monthly retainers.",
    detail: "Best for: Technical founders with ideas and limited time to write.",
  },
  {
    number: "08",
    title: "Industry Reports",
    description:
      "Original research documents designed to generate press, earn links, and establish authority. Full report, executive summary, launch press release, and distribution plan.",
    detail: "Best for: Companies with access to data, agencies building category leadership.",
  },
]

function ServiceRow({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.05 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="flex flex-col lg:flex-row gap-8 lg:gap-16 py-12 border-b border-black/10 group"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(12px)",
        transition: `opacity 0.6s ease ${Math.min(index, 3) * 60}ms, transform 0.6s ease ${Math.min(index, 3) * 60}ms`,
      }}
    >
      <div className="shrink-0 w-12">
        <span className="font-mono text-sm text-black/40">{service.number}</span>
      </div>
      <div className="flex-1 grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h3 className="text-2xl lg:text-3xl font-light mb-3 group-hover:translate-x-2 transition-transform duration-500">
            {service.title}
          </h3>
          <p className="text-base text-black/50 leading-relaxed">{service.description}</p>
        </div>
        <div className="text-sm text-black/45 leading-relaxed lg:pt-1">{service.detail}</div>
      </div>
    </div>
  )
}

export function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerInView, setHeaderInView] = useState(false)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderInView(true)
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div
          ref={headerRef}
          className="mb-16"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-4">
            <span className="w-8 h-px bg-black/30" />
            SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
            What we do.
            <br />
            <span className="text-black/40">Eight services, one standard.</span>
          </h2>
        </div>

        <div>
          {services.map((service, i) => (
            <ServiceRow key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
