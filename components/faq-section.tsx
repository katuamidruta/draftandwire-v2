"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { RevealText } from "./reveal-text"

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

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-black/[0.08]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
        aria-expanded={open}
      >
        <span className="text-lg md:text-xl font-light text-black/80 group-hover:text-black transition-colors">
          {q}
        </span>
        <Plus
          className="w-5 h-5 mt-1 shrink-0 text-black/40 transition-transform duration-300"
          strokeWidth={1.5}
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        />
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-base text-black/55 leading-relaxed max-w-2xl">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function FAQSection() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
        <div>
          <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-4">
            <span className="w-8 h-px bg-black/30" />
            FAQ
          </span>
          <RevealText
            as="h2"
            className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05]"
          >
            {"Common\nquestions."}
          </RevealText>
        </div>

        <div>
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
