"use client"

import { useEffect, useRef, useState } from "react"

// Word-by-word reveal — opacity + translateY only, no blur, capped per DESIGN_SYSTEM motion rules.
// Splits on spaces, preserves line breaks (\n → <br />).
export function RevealText({
  children,
  className = "",
  as: Tag = "h2",
  stagger = 60, // ms between words
  duration = 500, // ms per word (<= 600 per design system)
  delay = 0, // initial delay before first word
  threshold = 0.2,
}: {
  children: string
  className?: string
  as?: "h1" | "h2" | "h3" | "p" | "span"
  stagger?: number
  duration?: number
  delay?: number
  threshold?: number
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  // Tokenize: keep \n as line breaks, append NBSP to non-final words for spacing
  const parts = children.split(/(\n)/g)
  const tokens: { word: string; index: number }[] = []
  let wordIndex = 0
  parts.forEach((part) => {
    if (part === "\n") {
      tokens.push({ word: "\n", index: wordIndex++ })
    } else {
      part.split(" ").forEach((w, i, arr) => {
        if (w) tokens.push({ word: i < arr.length - 1 ? w + " " : w, index: wordIndex++ })
      })
    }
  })

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className} style={{ display: "block" }}>
      {tokens.map(({ word, index }) => {
        if (word === "\n") return <br key={`br-${index}`} />
        const wordDelay = delay + index * stagger
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(12px)",
              transition: visible
                ? `opacity ${duration}ms ease ${wordDelay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${wordDelay}ms`
                : "none",
            }}
          >
            {word}
          </span>
        )
      })}
    </Tag>
  )
}
