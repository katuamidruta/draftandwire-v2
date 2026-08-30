import { SectionHead } from "./furniture"
import { Reveal } from "./motion"
import { ArtColumns } from "./art"

const outcomes = [
  {
    title: "Visibility",
    tag: "Press + Distribution",
    description:
      "Get seen by journalists, editors, and the search engines your customers use. We write and distribute so your announcements land where they should.",
  },
  {
    title: "Authority",
    tag: "Content + Research",
    description:
      "Establish credibility in your category with research-backed articles and thought leadership that earns trust before a sale happens.",
  },
  {
    title: "Reach",
    tag: "Distribution",
    description:
      "Go beyond your existing audience. Wire distribution, guest posts, and industry publications put your story in front of the right readers.",
  },
  {
    title: "Discoverability",
    tag: "SEO + AEO",
    description:
      "Surface in search results and AI answer engines. AEO and SEO content structured for both Google and the LLMs your buyers consult.",
  },
]

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-[var(--paper-2)]">
      <SectionHead title="What we do" number="1.1" />

      {/* SuperHi split: art panel left, prose right */}
      <div className="grid lg:grid-cols-2">
        <Reveal className="border-b lg:border-b-0 lg:border-r border-[var(--rule-strong)] p-10 lg:p-16 flex items-center justify-center">
          {/* Asset slot 1:1 — swap for an image with the same square ratio anytime */}
          <ArtColumns className="w-full max-w-105 text-[var(--ink)]" />
        </Reveal>

        <div>
          {outcomes.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i * 60}
              className="border-b border-[var(--rule)] last:border-b-0 px-5 lg:px-8 py-8"
            >
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3 className="bs-display text-2xl lg:text-3xl">{o.title}</h3>
                <span className="bs-micro shrink-0">{o.tag}</span>
              </div>
              <p className="text-base leading-relaxed text-[var(--ink-soft)] max-w-xl">
                {o.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
