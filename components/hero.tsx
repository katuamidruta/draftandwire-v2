"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50)
    return () => clearTimeout(t)
  }, [])

  const reveal = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(8px)",
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
  })

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
        {/* Eyebrow */}
        <div style={reveal(0)}>
          <span className="flex items-center gap-3 text-sm font-mono text-black/50 mb-8">
            <span className="inline-block w-8 h-px bg-black/30 shrink-0" />
            Press releases & content distribution
          </span>
        </div>

        {/* Headline */}
        <div style={reveal(100)}>
          <h1 className="text-[clamp(3rem,12vw,10rem)] font-light leading-[0.9] tracking-tight mb-12">
            <span className="block">Write better.</span>
            <span className="block text-black/40">Reach further.</span>
          </h1>
        </div>

        {/* Sub + CTA */}
        <div
          className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end"
          style={reveal(300)}
        >
          <p className="text-xl text-black/50 leading-relaxed max-w-xl">
            We help startups and online businesses turn expertise into visibility
            through research-backed content, press releases, and strategic distribution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#111] text-white rounded-full px-8 h-14 text-base hover:bg-[#333] transition-colors group"
            >
              Get a Quote
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center border border-black/15 text-black/60 rounded-full px-8 h-14 text-base hover:border-black/30 hover:text-black hover:bg-black/[0.04] transition-all"
            >
              See Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
