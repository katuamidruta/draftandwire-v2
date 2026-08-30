"use client"

import { useState } from "react"
import { SectionHead } from "./furniture"
import { Reveal } from "./motion"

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

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal className="border-b border-[var(--rule-strong)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-baseline gap-5 px-5 lg:px-8 py-6 text-left group"
      >
        <span className="bs-micro tabular-nums shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1 text-xl lg:text-2xl font-medium tracking-tight group-hover:opacity-60 transition-opacity">
          {q}
        </span>
        <span
          className="text-2xl leading-none transition-transform duration-300 shrink-0"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-5 lg:px-8 pb-8 pl-14 lg:pl-21 text-base leading-relaxed text-[var(--ink-soft)] max-w-2xl">
            {a}
          </p>
        </div>
      </div>
    </Reveal>
  )
}

export function Faq() {
  return (
    <section id="faq">
      <SectionHead title="Common questions" number="3.1" />
      {faqs.map((f, i) => (
        <FaqItem key={f.q} q={f.q} a={f.a} index={i} />
      ))}
    </section>
  )
}
