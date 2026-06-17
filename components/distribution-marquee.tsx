"use client"

// Distribution reach via established wire networks. TEXT only (no logos → trademark-safe).
// Framing: "Distribution network" / "where your news travels" — NOT "as seen in".
const outlets = [
  "Yahoo Finance",
  "Associated Press",
  "Business Insider",
  "Benzinga",
  "Google News",
  "Street Insider",
  "Investing.com",
]

// Repeat the set enough times that one animated half (-50%) always overflows the
// widest viewport — keeps the loop gapless even with a short outlet list.
// Duration scales with REPEAT (24 * REPEAT = 48s at the original 2×) so speed is unchanged.
const REPEAT = 6

function Row({ items, reverse = false, muted = false }: { items: string[]; reverse?: boolean; muted?: boolean }) {
  return (
    <div className="flex overflow-hidden">
      <div
        className="flex shrink-0"
        style={{ animation: `${reverse ? "marqueeRight" : "marqueeLeft"} ${24 * REPEAT}s linear infinite` }}
      >
        {Array.from({ length: REPEAT }).map((_, rep) => (
          <div key={rep} className="flex shrink-0" aria-hidden={rep !== 0}>
            {items.map((o) => (
              <div
                key={`${o}-${rep}`}
                className="flex items-center gap-3.5 px-8 py-5 border-r border-black/[0.06] shrink-0"
              >
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${muted ? "bg-black/15" : "bg-black/20"}`} />
                <span
                  className={`text-sm md:text-base whitespace-nowrap tracking-wide ${
                    muted ? "text-black/35" : "text-black/55"
                  }`}
                >
                  {o}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function DistributionMarquee() {
  return (
    <section className="py-24 lg:py-32 border-t border-black/[0.06] overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 mb-14">
        <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-4">
          <span className="w-8 h-px bg-black/30" />
          DISTRIBUTION NETWORK
        </span>
        <p className="text-xl text-black/55 max-w-xl leading-relaxed">
          Where your news travels. We distribute across a network of established wire
          services that reaches leading financial and business outlets.
        </p>
      </div>

      <div className="border-y border-black/[0.06]">
        <Row items={outlets} />
        <div className="border-t border-black/[0.06]">
          <Row items={[...outlets].reverse()} reverse muted />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 mt-8">
        <p className="text-xs text-black/35 leading-relaxed max-w-lg">
          Distribution reach, not guaranteed editorial coverage. Actual placements vary by
          announcement and are reported back to you with links.
        </p>
      </div>
    </section>
  )
}
