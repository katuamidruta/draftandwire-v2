"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { RevealText } from "./reveal-text"

export function CTASection() {
  const [mouse, setMouse] = useState({ x: 50, y: 50 })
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
    const rect = e.currentTarget.getBoundingClientRect()
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section className="py-24 lg:py-32 overflow-hidden px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div
          ref={ref}
          className="relative border border-black"
          onMouseMove={handleMouseMove}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Cursor spotlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(600px circle at ${mouse.x}% ${mouse.y}%, rgba(0,0,0,0.06), transparent 40%)`,
            }}
          />

          {/* Corner marks */}
          <div className="absolute top-0 right-0 w-24 h-24 border-b border-l border-black/10" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-t border-r border-black/10" />

          <div className="relative z-10 px-8 lg:px-16 py-16 lg:py-24">
            <RevealText
              as="h2"
              className="text-4xl lg:text-7xl font-light tracking-tight leading-[0.95] mb-8"
            >
              Ready to be seen?
            </RevealText>
            <p className="text-xl text-black/50 mb-12 max-w-xl leading-relaxed">
              Tell us about your project. We&apos;ll respond within one business day.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#111] text-white rounded-full px-8 h-14 text-base hover:bg-[#333] transition-colors group"
            >
              Get a Quote
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="text-sm text-black/40 mt-6 font-mono">
              No calls. Response within one business day.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
