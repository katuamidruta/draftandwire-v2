"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const navLinks = ["Home", "Services", "About", "Contact"]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <nav
        className={`fixed z-50 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "top-4 left-4 right-4 h-14 bg-[#F5F4F0]/80 backdrop-blur-xl border border-black/10 rounded-2xl shadow-sm px-6"
            : "top-0 left-0 right-0 h-20 bg-transparent px-6 lg:px-12"
        }`}
        style={{ maxWidth: scrolled ? "1200px" : undefined, margin: scrolled ? "0 auto" : undefined }}
      >
        {/* Logo */}
        <Link href="/" className="font-sans font-medium tracking-tight text-xl text-[#111]">
          Draft & Wire
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link}
              href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              className="text-sm text-black/70 hover:text-black transition-colors relative group"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="bg-[#111] text-white rounded-full px-6 py-2.5 text-sm hover:bg-[#333] transition-colors"
          >
            Get a Quote →
          </Link>
        </div>

        {/* Hamburger button */}
        <button
          className="md:hidden relative flex items-center justify-center w-10 h-10"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {/* Top line */}
          <span
            className="absolute block w-6 h-px bg-[#111] origin-center"
            style={{
              transform: menuOpen ? "translateY(0) rotate(45deg)" : "translateY(-5px) rotate(0deg)",
              transition: "transform 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
            }}
          />
          {/* Middle line */}
          <span
            className="absolute block w-6 h-px bg-[#111]"
            style={{
              opacity: menuOpen ? 0 : 1,
              transform: menuOpen ? "scaleX(0)" : "scaleX(1)",
              transition: "opacity 0.25s ease, transform 0.25s ease",
            }}
          />
          {/* Bottom line */}
          <span
            className="absolute block w-6 h-px bg-[#111] origin-center"
            style={{
              transform: menuOpen ? "translateY(0) rotate(-45deg)" : "translateY(5px) rotate(0deg)",
              transition: "transform 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
            }}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 bg-[#F5F4F0] flex flex-col justify-center px-8 md:hidden"
        style={{
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
          pointerEvents: menuOpen ? "all" : "none",
          transition: menuOpen
            ? "opacity 0.35s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)"
            : "opacity 0.25s ease, transform 0.25s ease",
          willChange: "transform, opacity",
        }}
      >
        <nav className="flex flex-col gap-6">
          {["Home", "Services", "About", "Contact"].map((link, i) => (
            <Link
              key={link}
              href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              className="text-5xl font-light text-black/60 hover:text-black"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transition: menuOpen
                  ? `opacity 0.5s ease ${100 + i * 70}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${100 + i * 70}ms, color 0.2s ease`
                  : "opacity 0.15s ease, transform 0.15s ease, color 0.2s ease",
              }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </Link>
          ))}
        </nav>

        <div
          className="mt-16"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(12px)",
            transition: menuOpen
              ? "opacity 0.5s ease 310ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) 310ms"
              : "opacity 0.15s ease, transform 0.15s ease",
          }}
        >
          <Link
            href="/contact"
            className="inline-flex bg-[#111] text-white rounded-full px-7 py-3.5 text-sm hover:bg-[#333] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote →
          </Link>
        </div>
      </div>
    </>
  )
}
