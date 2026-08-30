"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion"
import { GlyphEnvelope, GlyphAsterisk } from "./art"

/* Reboot-style karaoke: words start dim and ink up as you scroll, with
   inline surprises (glyphs, links) hiding in the sentence. */

type Token =
  | { t: "w"; v: string }
  | { t: "glyph"; v: ReactNode }
  | { t: "link"; v: string; href: string }
  | { t: "break" }

const glyphCls = "inline-block h-[0.72em] w-auto align-baseline mx-1"

const tokens: Token[] = [
  { t: "w", v: "We" },
  { t: "w", v: "write." },
  { t: "w", v: "We" },
  { t: "w", v: "wire." },
  { t: "glyph", v: <GlyphAsterisk className={`${glyphCls} karaoke-spin`} /> },
  { t: "w", v: "Everything" },
  { t: "w", v: "runs" },
  { t: "w", v: "over" },
  { t: "link", v: "email", href: "mailto:hello@draftandwire.com" },
  { t: "glyph", v: <GlyphEnvelope className={glyphCls} /> },
  { t: "w", v: "—" },
  { t: "w", v: "no" },
  { t: "w", v: "calls," },
  { t: "w", v: "no" },
  { t: "w", v: "decks," },
  { t: "w", v: "no" },
  { t: "w", v: "Zoom" },
  { t: "w", v: "fatigue." },
  { t: "break" },
  { t: "w", v: "Brief" },
  { t: "w", v: "us" },
  { t: "w", v: "in" },
  { t: "w", v: "writing," },
  { t: "w", v: "get" },
  { t: "w", v: "back" },
  { t: "w", v: "clear," },
  { t: "w", v: "researched," },
  { t: "w", v: "journalist-standard" },
  { t: "link", v: "work", href: "/#services" },
  { t: "w", v: "—" },
  { t: "w", v: "then" },
  { t: "w", v: "we" },
  { t: "w", v: "put" },
  { t: "w", v: "it" },
  { t: "w", v: "on" },
  { t: "w", v: "the" },
  { t: "w", v: "wire." },
]

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const words = el.querySelectorAll<HTMLElement>(".karaoke-word")

    if (prefersReducedMotion()) {
      words.forEach((w) => (w.style.color = "var(--ink)"))
      return
    }

    // Pin the section while the words ink in, Reboot-style: the page holds
    // still for ~1.6 viewports of scroll so the sentence can be read.
    const tween = gsap.fromTo(
      words,
      { color: "var(--karaoke-dim)", autoAlpha: 0.9 },
      {
        color: "var(--ink)",
        autoAlpha: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 56px", // just under the fixed masthead
          end: "+=160%",
          pin: true,
          scrub: 1,
        },
      }
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section ref={sectionRef} className="border-t border-[var(--rule-strong)]">
      <div className="px-5 lg:px-8 max-w-6xl min-h-[calc(100vh-3.5rem)] flex flex-col justify-center py-16">
        <p className="bs-micro mb-10">2.0 — How we work</p>
        <p className="bs-display text-[clamp(1.9rem,5.2vw,4.4rem)] leading-[1.12]">
          {tokens.map((tok, i) => {
            if (tok.t === "break") return <span key={i} className="block h-[1.2em]" />
            if (tok.t === "glyph")
              return (
                <span key={i} className="karaoke-word" aria-hidden="true">
                  {tok.v}
                </span>
              )
            if (tok.t === "link")
              return (
                <a
                  key={i}
                  href={tok.href}
                  className="karaoke-word underline decoration-2 underline-offset-[6px] hover:opacity-60 transition-opacity"
                >
                  {tok.v}{" "}
                </a>
              )
            return (
              <span key={i} className="karaoke-word">
                {tok.v}{" "}
              </span>
            )
          })}
        </p>
        <p className="bs-micro mt-12">No calls. Response within one business day.</p>
      </div>
    </section>
  )
}
