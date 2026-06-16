"use client"

import { useRef, useState, useEffect } from "react"

const cards = [
  {
    title: "Visibility",
    description:
      "Get seen by journalists, editors, and the search engines your customers use. We write and distribute so your announcements land where they should.",
    tag: "PRESS + DISTRIBUTION",
  },
  {
    title: "Authority",
    description:
      "Establish credibility in your category with research-backed articles and thought leadership that earns trust before a sale happens.",
    tag: "CONTENT + RESEARCH",
  },
  {
    title: "Reach",
    description:
      "Go beyond your existing audience. Wire distribution, guest posts, and industry publications put your story in front of the right readers.",
    tag: "DISTRIBUTION",
  },
  {
    title: "Discoverability",
    description:
      "Surface in search results and AI answer engines. AEO and SEO content structured for both Google and the LLMs your buyers consult.",
    tag: "SEO + AEO",
  },
]

function BentoCard({
  card,
  delay,
}: {
  card: (typeof cards)[0]
  delay: number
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
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className="group relative rounded-2xl border border-black/[0.07] bg-white overflow-hidden p-8"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, border-color 0.3s ease, background-color 0.3s ease`,
        borderColor: undefined,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)"
        e.currentTarget.style.backgroundColor = "#fafaf8"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = ""
        e.currentTarget.style.backgroundColor = ""
      }}
    >
      {/* Mouse glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0,0,0,0.03), transparent 60%)",
        }}
      />

      <div className="relative z-10">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04] mb-6">
          {card.tag}
        </span>
        <h3 className="text-2xl lg:text-3xl font-light mb-3">{card.title}</h3>
        <p className="text-base text-black/50 leading-relaxed">{card.description}</p>
      </div>
    </div>
  )
}

export function BentoSection() {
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
            WHAT YOU&apos;RE BUYING
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
            Four outcomes.
            <br />
            <span className="text-black/40">One studio.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {cards.map((card, i) => (
            <BentoCard key={card.title} card={card} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
