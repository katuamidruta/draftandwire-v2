import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact — Draft & Wire",
  description:
    "Get a quote. Tell us what you need and we'll respond within one business day.",
}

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
            Let&apos;s talk.
            <br />
            <span className="text-black/40">Via email.</span>
          </h1>
          <p className="text-xl text-black/50 max-w-lg leading-relaxed">
            Tell us what you need. We&apos;ll respond within one business day with a
            clear scope and quote.
          </p>
        </div>
      </div>

      {/* Form + Info */}
      <div className="px-6 md:px-12 lg:px-20 border-t border-black/[0.06] py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20">
          <ContactForm />

          {/* Info sidebar */}
          <div className="space-y-10 lg:pt-2">
            {[
              {
                label: "Email",
                value: "hello@draftandwire.com",
                note: "We respond within one business day.",
              },
              {
                label: "Process",
                value: "Email-first, no calls",
                note: "We work entirely over email. No discovery calls, no Zoom — just clear written communication.",
              },
              {
                label: "Payment",
                value: "PayPal · Bank wire · USDT",
                note: "Payment is due before work begins. We accept PayPal invoices, international bank wire, and USDT (TRC-20).",
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-[11px] tracking-widest text-black/40 uppercase mb-2">
                  {item.label}
                </div>
                <div className="text-base text-black/70 mb-1">{item.value}</div>
                <div className="text-sm text-black/50 leading-relaxed">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
