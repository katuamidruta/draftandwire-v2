"use client"

import { useState, useEffect, useRef } from "react"

const steps = [
  {
    number: "I",
    title: "Brief",
    description: "Tell us what you need via email. We ask the right questions to understand your announcement, audience, and goals.",
  },
  {
    number: "II",
    title: "Write",
    description: "We research, write, and refine. You receive one polished draft to review — no back-and-forth, no calls required.",
  },
  {
    number: "III",
    title: "Deliver",
    description: "Final deliverable in Google Docs, formatted and ready to use — or we distribute it for you through wire services.",
  },
]

const STEP_DURATION = 5000

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const startRef = useRef<number>(Date.now())
  const rafRef = useRef<number>(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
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

  useEffect(() => {
    if (!inView) return
    startRef.current = Date.now()

    const tick = () => {
      const elapsed = Date.now() - startRef.current
      const pct = Math.min((elapsed / STEP_DURATION) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setActive((a) => (a + 1) % steps.length)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, inView])

  const handleStepClick = (i: number) => {
    cancelAnimationFrame(rafRef.current)
    setActive(i)
    setProgress(0)
  }

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div
        ref={sectionRef}
        className="max-w-6xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        {/* Header */}
        <div className="mb-16">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-4">
            <span className="w-8 h-px bg-black/30" />
            HOW IT WORKS
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
            Simple process.
            <br />
            <span className="text-black/40">No calls. Just results.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Steps */}
          <div>
            {steps.map((step, i) => (
              <button
                key={step.number}
                className="w-full text-left py-8 border-b border-black/10 group"
                onClick={() => handleStepClick(i)}
              >
                <div className="flex items-start gap-6">
                  <span className="font-mono text-sm text-black/40 w-8 shrink-0 mt-0.5">
                    {step.number}
                  </span>
                  <div className="flex-1">
                    <h3
                      className="text-2xl font-light mb-2 transition-colors duration-300"
                      style={{ color: active === i ? "#111" : "rgba(0,0,0,0.35)" }}
                    >
                      {step.title}
                    </h3>
                    <div
                      className="overflow-hidden transition-all duration-400"
                      style={{ maxHeight: active === i ? "80px" : "0px" }}
                    >
                      <p className="text-sm text-black/50 leading-relaxed pb-1">
                        {step.description}
                      </p>
                    </div>
                    {active === i && (
                      <div className="mt-4 h-px bg-black/10 relative overflow-hidden">
                        <div
                          className="absolute left-0 top-0 h-full bg-black/40"
                          style={{ width: `${progress}%`, transition: "width 0.1s linear" }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Deliverable preview */}
          <div className="bg-white border border-black/[0.07] rounded-2xl p-8 font-mono sticky top-28">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-black/[0.06]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
              </div>
              <span className="text-xs text-black/30">deliverable.pdf</span>
            </div>
            <div className="space-y-3 text-black/60 text-sm">
              <div className="text-[11px] tracking-widest text-black/45">PRESS RELEASE</div>
              <div className="h-px bg-black/[0.06]" />
              <div className="text-[11px] tracking-widest text-black/40">FOR IMMEDIATE RELEASE</div>
              <div className="text-sm text-black/70 leading-relaxed font-medium">
                [Company] Announces [Product]
              </div>
              <div className="h-px bg-black/[0.04]" />
              <div className="text-xs text-black/40 leading-relaxed">
                SAN FRANCISCO — [Lead paragraph<br />
                with AP Style formatting...]
              </div>
              <div className="space-y-1.5 pt-2 text-xs text-black/50">
                <div className="flex items-center gap-2">
                  <span className="text-black/20">●</span>
                  distributed: 300+ outlets
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-black/20">●</span>
                  format: AP Style
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-black/20">●</span>
                  turnaround: 48–72 hrs
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
