"use client"

import { useEffect, useRef, useState } from "react"
import { gsap, prefersReducedMotion } from "./motion"
import { RulesStack, MicroRow, TickerBar } from "./furniture"

function ScrollCue() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const update = () => setVisible(window.scrollY < 80)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <a
      href="/#what-we-do"
      aria-label="Scroll down"
      className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-1.5 bg-[var(--ink)] text-[var(--paper)] px-4 py-3 transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none" }}
    >
      <span className="bs-micro">Scroll</span>
      <span
        className="text-xl leading-none"
        style={{ animation: "scrollNudge 1.6s ease-in-out infinite" }}
        aria-hidden="true"
      >
        ↓
      </span>
    </a>
  )
}

export function Hero() {
  const wordmarkRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = wordmarkRef.current
    if (!el || prefersReducedMotion()) return
    const anim = gsap.fromTo(
      el,
      { yPercent: 30, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "power4.out", delay: 0.1 }
    )
    return () => {
      anim.kill()
    }
  }, [])

  return (
    <section className="pt-14">
      <ScrollCue />
      {/* Odin first screen: one full viewport — open paper above, the
          wordmark settles low, micro-row + rules + ticker anchor the base */}
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col justify-end">
        <div className="overflow-hidden px-1 pb-2">
          <h1
            ref={wordmarkRef}
            className="bs-display whitespace-nowrap text-[clamp(3.2rem,12.6vw,12.5rem)] leading-[0.9]"
          >
            Draft &amp; Wire
          </h1>
        </div>

        <MicroRow left="Draft & Wire" right="©2026" />
        <div className="px-0 py-3">
          <RulesStack />
        </div>

        <TickerBar text="Write better. Reach further." href="/#what-we-do" />
      </div>

      {/* Standfirst — press releases & content distribution */}
      <div className="grid lg:grid-cols-2 border-b border-[var(--rule-strong)]">
        <div className="px-5 lg:px-8 py-10 lg:py-14 border-b lg:border-b-0 lg:border-r border-[var(--rule-strong)]">
          <p className="bs-micro mb-5">Press releases &amp; content distribution</p>
          <p className="text-xl lg:text-2xl leading-relaxed text-[var(--ink)] max-w-xl">
            We help startups and online businesses turn expertise into visibility
            through research-backed content, press releases, and strategic
            distribution.
          </p>
        </div>
        <div className="flex flex-col justify-end px-5 lg:px-8 py-10 lg:py-14 gap-3">
          <a
            href="/#contact"
            className="group flex items-center justify-between bg-[var(--ink)] text-[var(--paper)] px-6 py-5 text-lg font-medium tracking-tight hover:opacity-85 transition-opacity"
          >
            Get a Quote
            <span className="transition-transform group-hover:translate-x-1.5" aria-hidden="true">
              →
            </span>
          </a>
          <a
            href="/#services"
            className="group flex items-center justify-between border border-[var(--rule-strong)] px-6 py-5 text-lg font-medium tracking-tight hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors"
          >
            See Services
            <span className="transition-transform group-hover:translate-x-1.5" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
