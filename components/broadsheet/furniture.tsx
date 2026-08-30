import { Reveal } from "./motion"

/** Odin's stacked-rules divider: descending line weights. */
export function RulesStack({ className }: { className?: string }) {
  return (
    <div className={`bs-rules ${className ?? ""}`} aria-hidden="true">
      <span style={{ height: 8 }} />
      <span style={{ height: 6 }} />
      <span style={{ height: 4 }} />
      <span style={{ height: 2 }} />
      <span style={{ height: 1 }} />
    </div>
  )
}

/** Corner-metadata row between hairlines: "DRAFT & WIRE ... ©2026". */
export function MicroRow({ left, right }: { left: string; right: string }) {
  return (
    <div className="border-y border-[var(--rule-strong)]">
      <div className="flex items-center justify-between px-5 lg:px-8">
        <span className="bs-micro">{left}</span>
        <span className="bs-micro">{right}</span>
      </div>
    </div>
  )
}

/** Full-bleed black ticker bar with an arrow — Odin 1:1. */
export function TickerBar({
  text,
  arrow = "↓",
  arrowLabel,
  href,
}: {
  text: string
  arrow?: string
  arrowLabel?: string
  href?: string
}) {
  const inner = (
    <div className="flex items-center justify-between px-5 lg:px-8 py-5 lg:py-6">
      <span className="text-xl lg:text-3xl font-medium tracking-tight">{text}</span>
      <span className="flex items-center gap-3">
        {arrowLabel && <span className="bs-micro">{arrowLabel}</span>}
        <span
          className="text-2xl lg:text-4xl leading-none"
          style={arrowLabel ? { animation: "scrollNudge 1.6s ease-in-out infinite" } : undefined}
          aria-hidden="true"
        >
          {arrow}
        </span>
      </span>
    </div>
  )
  return (
    <div className="bg-[var(--ink)] text-[var(--paper)]">
      {href ? (
        <a href={href} className="block hover:opacity-80 transition-opacity">
          {inner}
        </a>
      ) : (
        inner
      )}
    </div>
  )
}

/** Numbered manuscript section header: title left, "1.2" right, rule under. */
export function SectionHead({
  title,
  number,
  invert = false,
}: {
  title: string
  number: string
  invert?: boolean
}) {
  return (
    <Reveal>
      <div
        className={`flex items-end justify-between gap-6 px-5 lg:px-8 pt-16 lg:pt-24 pb-4 border-b ${
          invert ? "border-[color:rgba(245,244,240,0.4)]" : "border-[var(--rule-strong)]"
        }`}
      >
        <h2 className="bs-display text-3xl md:text-4xl lg:text-5xl">{title}</h2>
        <span className="bs-display text-3xl md:text-4xl lg:text-5xl tabular-nums">
          {number}
        </span>
      </div>
    </Reveal>
  )
}
