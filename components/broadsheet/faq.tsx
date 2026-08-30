import { SectionHead } from "./furniture"
import { Reveal } from "./motion"
import { ArtConcentric } from "./art"

/* Odin's "Does this describe you? 1.6", 1:1: small art top-left, lettered
   ledger on the right with a hairline ruled under every line of text —
   manuscript paper. */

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

      <div className="grid lg:grid-cols-[0.34fr_0.66fr] gap-10 px-5 lg:px-8 py-10 lg:py-14">
        {/* Small art thumbnail, Odin 1.6 top-left. Asset slot 1:1 — swap for
            an image anytime */}
        <div>
          <Reveal className="w-40 lg:w-44 aspect-square bg-[var(--paper-2)] p-6">
            <ArtConcentric className="w-full h-full text-[var(--ink)] opacity-70" />
          </Reveal>
        </div>

        {/* Ruled ledger */}
        <div>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 3) * 40}>
              <div className="bs-ruled grid grid-cols-[2.5rem_1fr] lg:grid-cols-[3.5rem_15rem_1fr] gap-x-4 lg:gap-x-8 pb-7 mb-10 text-[15px]">
                <span className="font-semibold">({letters[i]})</span>
                <span className="font-semibold tracking-tight">{f.q}</span>
                <p className="col-start-2 lg:col-start-3 text-[var(--ink-soft)]">
                  {f.a}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
