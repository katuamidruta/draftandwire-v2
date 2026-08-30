"use client"

import { useEffect, useRef } from "react"
import { SectionHead } from "./furniture"
import { gsap, prefersReducedMotion } from "./motion"

/* Odin's "Simplicity at our core 1.4", 1:1: three numbered stat cards that
   slide into place as you scroll; the last card carries the accent. */

const cards = [
  { label: "Respond within", stat: "1 business day", badge: "1" },
  { label: "First draft in", stat: "2–3 days", badge: "2" },
  { label: "On the wire in", stat: "48–72 hrs", badge: "3", accent: true },
]

export function Simplicity() {
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const els = row.querySelectorAll<HTMLElement>(".simplicity-card")
    if (prefersReducedMotion()) return

    const tween = gsap.fromTo(
      els,
      { x: (i) => 160 + i * 180, autoAlpha: 0 },
      {
        x: 0,
        autoAlpha: 1,
        stagger: 0.35,
        ease: "power1.out",
        scrollTrigger: {
          trigger: row,
          start: "top 98%",
          end: "top 12%",
          scrub: 1.2,
        },
      }
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section className="overflow-hidden">
      <SectionHead title="Simplicity at our core" number="1.4" />

      <div ref={rowRef} className="grid md:grid-cols-3 gap-4 px-5 lg:px-8 py-10 lg:py-14">
        {cards.map((card) => (
          <div
            key={card.badge}
            className={`simplicity-card flex flex-col justify-between min-h-72 lg:min-h-88 p-6 ${
              card.accent
                ? "bg-[var(--ink)] text-[var(--paper)]"
                : "bg-[var(--paper-3)]"
            }`}
          >
            <span className="bs-micro">{card.label}</span>
            <span className="bs-display text-4xl lg:text-6xl text-center">
              {card.stat}
            </span>
            <span
              className={`self-start border px-2.5 py-1 bs-micro tabular-nums ${
                card.accent
                  ? "border-[color:rgba(245,244,240,0.5)]"
                  : "border-[var(--rule-strong)]"
              }`}
            >
              {card.badge}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
