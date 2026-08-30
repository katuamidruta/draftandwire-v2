"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { GlyphEnvelope } from "./art"

const links = [
  { label: "What we do", href: "/#what-we-do" },
  { label: "Services", href: "/#services" },
  { label: "Why us", href: "/#why-us" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
]

export function Masthead() {
  const [open, setOpen] = useState(false)
  // On mobile the masthead stays hidden until the visitor scrolls down.
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)")
    const update = () => setHidden(mq.matches && window.scrollY < 80 && !open)
    update()
    window.addEventListener("scroll", update, { passive: true })
    mq.addEventListener("change", update)
    return () => {
      window.removeEventListener("scroll", update)
      mq.removeEventListener("change", update)
    }
  }, [open])

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-[var(--paper)] transition-transform duration-500"
      style={{ transform: hidden ? "translateY(-100%)" : "translateY(0)" }}
    >
      <div className="flex items-center justify-between px-5 lg:px-8 h-14">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Draft & Wire — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-transparent.png"
            alt="Draft & Wire"
            className="h-9 w-auto"
          />
        </Link>

        {/* Odin-style: plain text links, envelope + underlined CTA far right */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] tracking-tight hover:opacity-50 transition-opacity"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="flex items-center gap-2 text-[15px] tracking-tight underline underline-offset-4 hover:opacity-50 transition-opacity"
          >
            <GlyphEnvelope className="w-5 h-auto" />
            Get a Quote
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden bs-micro"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? "Close ✕" : "Index ☰"}
        </button>
      </div>

      {/* Mobile index — manuscript listing */}
      {open && (
        <nav className="lg:hidden border-y border-[var(--rule-strong)] bg-[var(--paper)]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-5 py-4 border-b border-[var(--rule)]"
            >
              <span className="text-xl font-medium tracking-tight">{l.label}</span>
              <span aria-hidden="true">→</span>
            </a>
          ))}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between px-5 py-4 bg-[var(--ink)] text-[var(--paper)]"
          >
            <span className="text-xl font-medium tracking-tight">Get a Quote</span>
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      )}
    </header>
  )
}
