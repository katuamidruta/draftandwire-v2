import { SectionHead } from "./furniture"
import { Reveal, MobileScrub } from "./motion"
import { ArtConcentric, ArtWire, ArtHalftone } from "./art"

/* Odin's Crow comparison pattern, 1:1: two frowning columns, one smiling. */

const columns = [
  {
    title: "DIY PR",
    good: false,
    art: <ArtConcentric className="h-full w-auto text-[var(--ink)] opacity-40" />,
    rows: [
      "Hours lost writing instead of building",
      "No wire access or media relationships",
      "Formatting mistakes kill credibility",
      "Releases read like ads, get ignored",
      "No idea where it was published",
    ],
  },
  {
    title: "Traditional Agency",
    good: false,
    art: <ArtWire className="h-full w-auto text-[var(--ink)] opacity-40" />,
    rows: [
      "Retainers before any work starts",
      "Discovery calls, kickoff calls, sync calls",
      "Weeks of onboarding before a draft",
      "Junior staff writes, senior name bills",
      "Scope creep priced by the hour",
    ],
  },
  {
    title: "Draft & Wire",
    good: true,
    art: <ArtHalftone className="h-full w-auto text-[var(--paper)] opacity-60" />,
    rows: [
      "Flat quote, pay per deliverable",
      "Email-only. Zero meetings",
      "First draft in 2–3 business days",
      "Written by the people you hired",
      "Distribution report with real links",
    ],
  },
]

export function Compare() {
  return (
    <section id="why-us" className="bg-[var(--paper-3)]">
      <SectionHead title="Working with us" number="1.3" />

      <div className="grid lg:grid-cols-3">
        {columns.map((col, ci) => (
          <Reveal
            key={col.title}
            delay={ci * 90}
            className={`${
              ci < columns.length - 1 ? "border-b lg:border-b-0 lg:border-r" : ""
            } border-[var(--rule-strong)] ${
              col.good ? "bg-[var(--ink)] text-[var(--paper)]" : ""
            }`}
          >
            <MobileScrub>
            <div className="px-5 lg:px-8 pt-10 pb-6">
              {/* Asset slot 1:1 (square) — swap for an image anytime; fixed
                  height keeps the three column titles aligned */}
              <div className="h-44 lg:h-56 mb-8 flex items-start">{col.art}</div>
              <h3
                className={`bs-display text-3xl lg:text-4xl ${
                  col.good ? "" : "opacity-45"
                }`}
              >
                {col.title}
              </h3>
            </div>
            <ul className="px-5 lg:px-8 pb-12">
              {col.rows.map((row) => (
                <li
                  key={row}
                  className={`flex items-start gap-3 py-3.5 border-t ${
                    col.good
                      ? "border-[color:rgba(245,244,240,0.25)]"
                      : "border-[var(--rule)] text-[var(--ink-soft)]"
                  }`}
                >
                  <span aria-hidden="true" className="mt-0.5">
                    {col.good ? "☺" : "☹"}
                  </span>
                  <span className="text-base leading-relaxed">{row}</span>
                </li>
              ))}
            </ul>
            </MobileScrub>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
