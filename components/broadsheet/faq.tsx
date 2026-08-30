import { SectionHead } from "./furniture"
import { Reveal } from "./motion"

/* Odin's "Does this describe you? 1.6" ledger, 1:1: lettered rows, bold
   label left, answer right, double hairline rules between entries. */

const faqs = [
  {
    q: "How does press release distribution work?",
    a: "We write the release (or refine yours), then distribute it through established wire services matched to your announcement — selected for relevance, not volume. You receive a report with links and placements.",
  },
  {
    q: "What does “pickup” mean?",
    a: "Pickup is when an outlet publishes or syndicates your release. Distribution guarantees reach across the network; pickup depends on genuine news value. We optimize for relevance, and report actual placements back to you.",
  },
  {
    q: "How long does everything take?",
    a: "Writing is 2–6 business days depending on the piece. Distribution is 1–2 business days after you approve. The exact timeline is stated in your quote before work begins.",
  },
  {
    q: "Do you really not do calls?",
    a: "Correct. Everything runs over email — brief, drafts, revisions, and delivery. Clear written communication, no scheduling overhead, no time-zone friction.",
  },
  {
    q: "How does payment work?",
    a: "Payment is due before work begins. We accept PayPal invoices, international bank wire (Wise), and USDT (TRC-20). For projects over $500, a 50% deposit starts the work.",
  },
  {
    q: "How many revisions are included?",
    a: "One round of revisions is included on every deliverable. Additional rounds are available, and a significant scope change may need a revised quote.",
  },
]

const letters = ["A", "B", "C", "D", "E", "F", "G", "H"]

export function Faq() {
  return (
    <section id="faq">
      <SectionHead title="Common questions" number="3.1" />
      <div className="px-5 lg:px-8 py-10 lg:py-14">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={Math.min(i, 3) * 50}>
            <div className="grid grid-cols-[3rem_1fr] lg:grid-cols-[4rem_1fr_1.1fr] gap-x-4 lg:gap-x-8 items-baseline border-t border-[var(--rule-strong)] pt-4">
              <span className="font-semibold">({letters[i]})</span>
              <p className="font-semibold text-base lg:text-lg tracking-tight border-b border-[var(--rule-strong)] pb-3">
                {f.q}
              </p>
              <p className="col-start-2 lg:col-start-3 text-base leading-relaxed text-[var(--ink-soft)] border-b border-[var(--rule)] pb-3 pt-3 lg:pt-0">
                {f.a}
              </p>
            </div>
            {/* Double-rule breather between ledger entries */}
            <div className="h-3 border-b border-[var(--rule)]" aria-hidden="true" />
            <div className="h-6" aria-hidden="true" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
