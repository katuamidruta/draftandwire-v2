/**
 * Inline SVG art — abstract editorial diagrams in ink, ala Odin's 3D renders
 * but flat broadsheet. Every piece fills its container (aspect locked by the
 * parent). To swap any of these for a real image later: replace the Art
 * component usage with an img of the same aspect ratio — layout does not
 * depend on the SVG internals.
 */

const stroke = "currentColor"

/** Halftone dot grid with falloff — print/press. Aspect 1:1. */
export function ArtHalftone({ className }: { className?: string }) {
  const dots: React.ReactNode[] = []
  const N = 12
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const t = (r + c) / (2 * (N - 1))
      const radius = 1.2 + t * 9
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={20 + c * 32.7}
          cy={20 + r * 32.7}
          r={radius}
          fill={stroke}
        />
      )
    }
  }
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {dots}
    </svg>
  )
}

/** Concentric circles + crosshair — reach/distribution. Aspect 1:1. */
export function ArtConcentric({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
      {[170, 136, 102, 68, 34].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} stroke={stroke} strokeWidth="1.5" />
      ))}
      <line x1="200" y1="10" x2="200" y2="390" stroke={stroke} strokeWidth="1" />
      <line x1="10" y1="200" x2="390" y2="200" stroke={stroke} strokeWidth="1" />
      <circle cx="200" cy="200" r="10" fill={stroke} />
      <circle cx="302" cy="98" r="7" fill={stroke} />
      <circle cx="98" cy="302" r="5" fill={stroke} />
    </svg>
  )
}

/** Newspaper column blocks — the draft. Aspect 1:1. */
export function ArtColumns({ className }: { className?: string }) {
  const lines: React.ReactNode[] = []
  const cols = [
    { x: 24, w: 168 },
    { x: 208, w: 168 },
  ]
  cols.forEach((col, ci) => {
    for (let i = 0; i < 17; i++) {
      const y = 88 + i * 18
      const w = i % 5 === 4 ? col.w * 0.55 : col.w
      lines.push(
        <rect key={`${ci}-${i}`} x={col.x} y={y} width={w} height="4" fill={stroke} />
      )
    }
  })
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <rect x="24" y="24" width="352" height="36" fill={stroke} />
      {lines}
    </svg>
  )
}

/** One origin fanning out to endpoints — the wire. Aspect 1:1. */
export function ArtWire({ className }: { className?: string }) {
  const ends = [40, 105, 170, 235, 300, 360]
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
      {ends.map((y) => (
        <path
          key={y}
          d={`M 40 200 C 160 200 220 ${y} 340 ${y}`}
          stroke={stroke}
          strokeWidth="1.5"
        />
      ))}
      <rect x="24" y="184" width="32" height="32" fill={stroke} />
      {ends.map((y) => (
        <circle key={`c${y}`} cx="348" cy={y} r="6" fill={stroke} />
      ))}
    </svg>
  )
}

/** Inline glyph — envelope, for the manifesto. */
export function GlyphEnvelope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" className={className} aria-hidden="true" fill="none">
      <rect x="1.5" y="1.5" width="29" height="21" stroke={stroke} strokeWidth="2.5" />
      <path d="M 2 3 L 16 14 L 30 3" stroke={stroke} strokeWidth="2.5" />
    </svg>
  )
}

/** Editorial question mark on manuscript ruling — for the FAQ. Aspect 1:1. */
export function ArtQuestion({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {[300, 330, 360].map((y) => (
        <rect key={y} x="24" y={y} width="352" height="1.5" fill={stroke} />
      ))}
      <text
        x="200"
        y="252"
        textAnchor="middle"
        fill={stroke}
        style={{
          font: "650 300px var(--font-geist-sans), ui-sans-serif, sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        ?
      </text>
    </svg>
  )
}

/** Monochrome payment marks — simplified, brand-safe single-ink versions. */
export function GlyphPayPal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g transform="skewX(-8)">
        <path
          d="M9 3h6a4.4 4.4 0 0 1 0 8.8h-3.4L10.4 19H6.8L9 3z"
          fill={stroke}
          opacity="0.45"
        />
        <path
          d="M11.6 6h6a4.4 4.4 0 0 1 0 8.8h-3.4L13 22H9.4L11.6 6z"
          fill={stroke}
        />
      </g>
    </svg>
  )
}

export function GlyphWise({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M4 3h15l-3.2 5.2h4.7L7.6 22l2.6-8.3H5.4l3.2-5.2H4.6L4 3z"
        fill={stroke}
      />
    </svg>
  )
}

export function GlyphTether({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="10.5" stroke={stroke} strokeWidth="2" />
      <rect x="7" y="6.6" width="10" height="2.1" fill={stroke} />
      <rect x="10.95" y="6.6" width="2.1" height="10.8" fill={stroke} />
      <rect x="8.2" y="10.4" width="7.6" height="1.7" fill={stroke} />
    </svg>
  )
}

/** Inline glyph — asterisk/press mark, for the manifesto. */
export function GlyphAsterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g stroke={stroke} strokeWidth="3" strokeLinecap="square">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.3" y1="7" x2="20.7" y2="17" />
        <line x1="3.3" y1="17" x2="20.7" y2="7" />
      </g>
    </svg>
  )
}
