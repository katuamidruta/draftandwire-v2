"use client"

import { useState } from "react"
import { SectionHead } from "./furniture"
import { Reveal } from "./motion"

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

function ServiceRow({ service }: { service: Service }) {
  const [open, setOpen] = useState(false)

  return (
    <Reveal className="border-b border-[var(--rule-strong)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`group w-full text-left transition-colors duration-300 ${
          open
            ? "bg-[var(--ink)] text-[var(--paper)]"
            : "hover:bg-[var(--ink)] hover:text-[var(--paper)]"
        }`}
      >
        <div className="flex items-baseline gap-5 lg:gap-10 px-5 lg:px-8 py-6 lg:py-8">
          <span className="bs-display text-3xl lg:text-6xl tabular-nums opacity-30">
            {service.number}
          </span>
          <span className="bs-display flex-1 text-2xl lg:text-5xl">
            {service.title}
          </span>
          <span
            className="text-2xl lg:text-4xl leading-none transition-transform duration-300"
            style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
            aria-hidden="true"
          >
            +
          </span>
        </div>
      </button>

      <div
        className="grid transition-all duration-400 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="grid lg:grid-cols-2 border-t border-[var(--rule)]">
            <div className="px-5 lg:px-8 py-8 lg:border-r border-[var(--rule)]">
              <p className="text-base leading-relaxed text-[var(--ink-soft)]">
                {service.description}
              </p>
              <p className="text-sm mt-4 text-[var(--ink-soft)]">
                <span className="bs-micro">Best for — </span>
                {service.bestFor}
              </p>
            </div>
            <div className="px-5 lg:px-8 py-8 border-t lg:border-t-0 border-[var(--rule)]">
              <div className="flex flex-wrap gap-2">
                {service.output.split(" · ").map((tag) => (
                  <span
                    key={tag}
                    className="border border-[var(--rule-strong)] px-3 py-1.5 bs-micro"
                  >
                    {tag}
                  </span>
                ))}
                <span className="bg-[var(--ink)] text-[var(--paper)] px-3 py-1.5 bs-micro">
                  {service.delivery}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function ServicesIndex() {
  return (
    <section id="services">
      <SectionHead title="Services" number="1.2" />
      <div>
        {services.map((s) => (
          <ServiceRow key={s.number} service={s} />
        ))}
      </div>
    </section>
  )
}
