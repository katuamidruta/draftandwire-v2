import type { Metadata } from "next"
import { Mail, MessageSquare, CreditCard } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { RevealText } from "@/components/reveal-text"

export const metadata: Metadata = {
  title: "Contact — Draft & Wire",
  description:
    "Get a quote. Tell us what you need and we'll respond within one business day.",
}

const info = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@draftandwire.com",
    note: "We respond within one business day.",
  },
  {
    icon: MessageSquare,
    label: "Process",
    value: "Email-first, no calls",
    note: "We work entirely over email. No discovery calls, no Zoom — just clear written communication.",
  },
  {
    icon: CreditCard,
    label: "Payment",
    value: "PayPal · Bank wire · USDT",
    note: "Payment is due before work begins. We accept PayPal invoices, international bank wire, and USDT (TRC-20).",
  },
]

export default function ContactPage() {
  return (
    <main className="pt-32">
      {/* Header */}
      <div className="px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-6xl mx-auto">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-black/50 mb-6">
            <span className="w-8 h-px bg-black/30" />
            CONTACT
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[0.95] mb-6">
            <RevealText as="span" className="block">{"Let's talk."}</RevealText>
            <RevealText as="span" className="block text-black/40" delay={120}>
              Via email.
            </RevealText>
          </h1>
          <p className="text-xl text-black/50 max-w-lg leading-relaxed">
            Tell us what you need. We&apos;ll respond within one business day with a
            clear scope and quote.
          </p>
        </div>
      </div>

      {/* Form + Info */}
      <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06] py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-24">
          {/* Form */}
          <div>
            <ContactForm />
          </div>

          {/* Info sidebar */}
          <div>
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/60 px-4 py-2 mb-10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs tracking-wide text-black/60">
                Currently accepting new projects
              </span>
            </div>

            <div className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
              {info.map((item) => (
                <div key={item.label} className="flex gap-4 py-6">
                  <div className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg border border-black/10 bg-white">
                    <item.icon className="w-4 h-4 text-black/55" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-[11px] tracking-widest text-black/45 uppercase mb-1.5">
                      {item.label}
                    </div>
                    <div className="text-base text-black/80 mb-1">{item.value}</div>
                    <div className="text-sm text-black/50 leading-relaxed">
                      {item.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
