"use client"

import { useState } from "react"
import Link from "next/link"

const links = [
  { label: "What we do", href: "/#what-we-do", num: "1.1" },
  { label: "Services", href: "/#services", num: "1.2" },
  { label: "Why us", href: "/#why-us", num: "1.3" },
  { label: "Process", href: "/#process", num: "2.1" },
  { label: "FAQ", href: "/#faq", num: "3.1" },
]

export function Masthead() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[var(--paper)] border-b border-[var(--rule-strong)]">
      <div className="flex items-center justify-between px-5 lg:px-8 h-14">
        <Link
          href="/"
          className="font-semibold tracking-tight text-lg"
          onClick={() => setOpen(false)}
        >
          Draft &amp; Wire
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.num}
              href={l.href}
              className="bs-micro hover:opacity-50 transition-opacity"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="bg-[var(--ink)] text-[var(--paper)] bs-micro px-4 py-2 hover:opacity-80 transition-opacity"
          >
            Get a Quote →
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
        <nav className="lg:hidden border-t border-[var(--rule-strong)] bg-[var(--paper)]">
          {links.map((l) => (
            <a
              key={l.num}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-5 py-4 border-b border-[var(--rule)]"
            >
              <span className="text-xl font-medium tracking-tight">{l.label}</span>
              <span className="bs-micro">{l.num}</span>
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
