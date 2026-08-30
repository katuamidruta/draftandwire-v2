"use client"

import { GlyphEnvelope } from "./art"

/* Odin's Crow footer, 1:1: mega wordmark marquee, project row + stacked nav
   links, "Get in touch" mega link bottom-left, colophon micro bottom-right. */

const navLinks = [
  ["What we do", "/#what-we-do"],
  ["Services", "/#services"],
  ["Why us", "/#why-us"],
  ["Process", "/#process"],
  ["FAQ", "/#faq"],
]

function WordmarkMarquee() {
  // Alternating monogram / wordmark keeps the typographic rhythm while
  // putting the actual logo on display.
  const items = Array.from({ length: 4 }, (_, i) => (
    <span
      key={i}
      className="bs-display flex items-center whitespace-nowrap px-8 gap-16 text-[clamp(4rem,11vw,10.5rem)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-transparent.png"
        alt=""
        className="h-[clamp(3rem,8vw,7.5rem)] w-auto"
      />
      <span aria-hidden="true">—</span>
      <span>Draft &amp; Wire</span>
      <span aria-hidden="true">—</span>
    </span>
  ))
  return (
    <div className="overflow-hidden py-10 lg:py-16">
      <div
        className="flex w-max"
        style={{ animation: "marqueeLeft 60s linear infinite" }}
      >
        <div className="flex">{items}</div>
        <div className="flex" aria-hidden="true">{items}</div>
      </div>
    </div>
  )
}

export function Colophon() {
  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="pt-6">
      <WordmarkMarquee />

      <div className="grid lg:grid-cols-2 gap-x-24 gap-y-12 px-5 lg:px-8 pb-24">
        {/* Start-a-project row — Odin's newsletter slot, adapted */}
        <div>
          <a
            href="/#contact"
            className="group flex items-end justify-between border-b border-[var(--rule-strong)] pb-3 text-xl lg:text-2xl tracking-tight"
          >
            Start a project *
            <span className="transition-transform group-hover:translate-x-1.5" aria-hidden="true">
              →
            </span>
          </a>
          <p className="bs-micro mt-3 max-w-xs opacity-70">
            Tell us what you need. We reply within one business day — everything
            in writing.
          </p>
        </div>

        {/* Stacked nav, hairline above each row */}
        <nav>
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="block border-t border-[var(--rule-strong)] py-1.5 text-lg tracking-tight hover:opacity-50 transition-opacity"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={backToTop}
            className="flex w-full items-center justify-between border-y border-[var(--rule-strong)] py-1.5 text-lg tracking-tight hover:opacity-50 transition-opacity"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </button>
        </nav>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 px-5 lg:px-8 pb-8">
        <a
          href="mailto:hello@draftandwire.com"
          className="group flex items-center gap-4 lg:gap-5"
        >
          <GlyphEnvelope className="w-9 lg:w-12 h-auto" />
          <span className="bs-display text-4xl lg:text-6xl underline underline-offset-8 decoration-[3px] group-hover:opacity-60 transition-opacity">
            Get in touch
          </span>
        </a>
        <div className="flex items-center gap-10">
          <span className="bs-micro">© 2026 Draft &amp; Wire</span>
          <span className="bs-micro">Website by rwxstudio</span>
        </div>
      </div>
    </footer>
  )
}
