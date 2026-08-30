/* Distribution network as a broadsheet stock ticker.
   Outlet list = XpressWire-verified ONLY (see STATUS.md) — do not add outlets. */

const outlets = [
  "Yahoo Finance",
  "Associated Press",
  "Business Insider",
  "Benzinga",
  "Google News",
  "Street Insider",
  "Investing.com",
  "300+ outlets",
]

const REPEAT = 6

function Row({ reverse }: { reverse?: boolean }) {
  const items = Array.from({ length: REPEAT }, () => outlets).flat()
  return (
    <div className="overflow-hidden border-b border-[color:rgba(245,244,240,0.25)]">
      <div
        className="flex w-max whitespace-nowrap"
        style={{
          animation: `${reverse ? "marqueeRight" : "marqueeLeft"} ${24 * REPEAT}s linear infinite`,
        }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {items.map((o, i) => (
              <span
                key={`${half}-${i}`}
                className="bs-display text-2xl lg:text-4xl px-6 py-4 border-r border-[color:rgba(245,244,240,0.25)]"
              >
                {o}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function WireTicker() {
  return (
    <section className="bg-[var(--ink)] text-[var(--paper)] border-t border-[color:rgba(245,244,240,0.25)]">
      <div className="flex items-center justify-between px-5 lg:px-8 py-4">
        <span className="bs-micro" style={{ color: "var(--paper)" }}>
          2.2 — Distribution network
        </span>
        <span className="bs-micro" style={{ color: "var(--paper)" }}>
          Live wire
        </span>
      </div>
      <Row />
      <Row reverse />
      <p className="bs-micro px-5 lg:px-8 py-4 opacity-60" style={{ color: "var(--paper)" }}>
        Distribution reach, not guaranteed editorial coverage.
      </p>
    </section>
  )
}
