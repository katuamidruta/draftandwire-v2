"use client"

import { useEffect, useRef, useState } from "react"
import { SectionHead } from "./furniture"

const steps = [
  {
    number: "I",
    title: "Brief",
    description:
      "Tell us what you need via email. We ask the right questions to understand your announcement, audience, and goals.",
  },
  {
    number: "II",
    title: "Write",
    description:
      "We research, write, and refine. You receive one polished draft to review — no back-and-forth, no calls required.",
  },
  {
    number: "III",
    title: "Deliver",
    description:
      "Final deliverable in Google Docs, formatted and ready to use — or we distribute it for you through wire services.",
  },
]

export function Process() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = stepRefs.current.indexOf(entry.target as HTMLDivElement)
            if (idx !== -1) setActive(idx)
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" }
    )
    stepRefs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="process" className="bg-[var(--ink)] text-[var(--paper)]">
      <SectionHead title="Process" number="2.1" invert />

      <div className="grid lg:grid-cols-2">
        {/* SuperHi pinned panel: mega numeral swaps as steps pass */}
        <div className="hidden lg:block border-r border-[color:rgba(245,244,240,0.25)]">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] flex flex-col justify-between p-8">
            <span className="bs-micro" style={{ color: "var(--paper)" }}>
              Simple process. No calls. Just results.
            </span>
            <span
              key={active}
              className="bs-display text-[16rem] leading-none select-none"
              style={{ animation: "fadeUp 0.5s ease both" }}
            >
              {steps[active].number}
            </span>
            <span className="bs-micro" style={{ color: "var(--paper)" }}>
              {String(active + 1).padStart(2, "0")} / 03
            </span>
          </div>
        </div>

        <div>
          {steps.map((step, i) => (
            <div
              key={step.number}
              ref={(el) => {
                stepRefs.current[i] = el
              }}
              className="border-b border-[color:rgba(245,244,240,0.25)] px-5 lg:px-8 py-16 lg:min-h-[60vh] flex flex-col justify-center"
            >
              <span className="bs-display text-5xl lg:hidden mb-4 opacity-40">
                {step.number}
              </span>
              <h3
                className="bs-display text-4xl lg:text-6xl mb-6 transition-opacity duration-500"
                style={{ opacity: active === i ? 1 : 0.35 }}
              >
                {step.title}
              </h3>
              <p
                className="text-lg leading-relaxed max-w-md transition-opacity duration-500"
                style={{ opacity: active === i ? 0.75 : 0.3 }}
              >
                {step.description}
              </p>
            </div>
          ))}

          {/* Deliverable specimen — broadsheet clipping */}
          <div className="px-5 lg:px-8 py-12">
            <div className="border border-[color:rgba(245,244,240,0.4)] p-6 lg:p-8 max-w-md font-mono text-sm">
              <div className="bs-micro pb-3 mb-4 border-b border-[color:rgba(245,244,240,0.25)]" style={{ color: "var(--paper)" }}>
                deliverable.pdf
              </div>
              <div className="space-y-2.5 opacity-80">
                <div className="bs-micro" style={{ color: "var(--paper)" }}>
                  For immediate release
                </div>
                <p className="font-medium">[Company] Announces [Product]</p>
                <p className="opacity-60 text-xs leading-relaxed">
                  SAN FRANCISCO — [Lead paragraph with AP Style formatting...]
                </p>
                <div className="pt-2 space-y-1 text-xs opacity-60">
                  <p>● distributed: 300+ outlets</p>
                  <p>● format: AP Style</p>
                  <p>● turnaround: 48–72 hrs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
