"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHead } from "./furniture"
import { MobileScrub } from "./motion"

/* SuperHi "Explore" pattern, 1:1: pinned left menu of titles, right column
   scrolls the descriptions; the active title inverts as its block passes. */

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

export function ServicesIndex() {
  const [active, setActive] = useState(0)
  const blockRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = blockRefs.current.indexOf(entry.target as HTMLDivElement)
            if (idx !== -1) setActive(idx)
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    blockRefs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const jumpTo = (i: number) => {
    blockRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  return (
    <section id="services">
      <SectionHead title="Services" number="1.2" />

      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
        {/* Pinned menu — SuperHi Explore left panel */}
        <div className="hidden lg:block border-r border-[var(--rule-strong)]">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] flex flex-col gap-2 p-8">
            {services.map((s, i) => (
              <button
                key={s.number}
                type="button"
                onClick={() => jumpTo(i)}
                className={`group flex flex-1 items-center gap-4 border px-5 text-left transition-colors duration-300 ${
                  active === i
                    ? "bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]"
                    : "border-[var(--rule-strong)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                }`}
              >
                <span
                  className="transition-all duration-300"
                  style={{ letterSpacing: active === i ? "0.2em" : "0" }}
                  aria-hidden="true"
                >
                  →
                </span>
                <span className="bs-display flex-1 text-2xl xl:text-3xl">{s.title}</span>
                <span className="bs-micro tabular-nums opacity-60">{s.number}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrolling descriptions */}
        <div>
          {services.map((s, i) => (
            <div
              key={s.number}
              ref={(el) => {
                blockRefs.current[i] = el
              }}
              className="border-b border-[var(--rule-strong)] px-5 lg:px-8 py-12 lg:py-10 lg:min-h-[calc((100vh-3.5rem)/2.5)] flex flex-col justify-center"
            >
              <MobileScrub>
              {/* Mobile keeps its own heading; desktop reads it off the menu */}
              <div className="flex items-baseline gap-4 mb-6 lg:hidden">
                <span className="bs-display text-3xl tabular-nums opacity-30">
                  {s.number}
                </span>
                <h3 className="bs-display text-2xl">{s.title}</h3>
              </div>
              <p className="hidden lg:block bs-micro mb-6">
                {s.number} — {s.title}
              </p>

              <p className="text-lg lg:text-xl leading-relaxed text-[var(--ink-soft)]">
                {s.description}
              </p>
              <p className="text-sm mt-5 text-[var(--ink-soft)]">
                <span className="bs-micro">Best for — </span>
                {s.bestFor}
              </p>
              <div className="flex flex-wrap gap-2 mt-8">
                {s.output.split(" · ").map((tag) => (
                  <span
                    key={tag}
                    className="border border-[var(--rule-strong)] px-3 py-1.5 bs-micro"
                  >
                    {tag}
                  </span>
                ))}
                <span className="bg-[var(--ink)] text-[var(--paper)] px-3 py-1.5 bs-micro">
                  {s.delivery}
                </span>
              </div>
              </MobileScrub>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
