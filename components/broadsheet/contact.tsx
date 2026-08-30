"use client"

import { useState } from "react"
import { SectionHead } from "./furniture"
import { Reveal } from "./motion"
import { GlyphPayPal, GlyphWise, GlyphTether } from "./art"

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? ""

const services = [
  "Press Release Writing",
  "Press Release Distribution",
  "SEO Content",
  "AEO Content",
  "Not sure — help me decide",
]

const fieldCls =
  "w-full bg-transparent border-0 border-b border-[var(--rule-strong)] px-0 py-3 text-lg text-[var(--ink)] focus:outline-none focus:border-b-2 transition-all placeholder:text-[var(--ink-faint)] rounded-none"

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle")
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
    _gotcha: "", // honeypot — humans never see this
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Honeypot tripped — silently accept, never send (bots think they succeeded)
    if (form._gotcha) {
      setStatus("done")
      return
    }

    if (!FORM_ENDPOINT) {
      const body = encodeURIComponent(
        `Name: ${form.name}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`
      )
      window.location.href = `mailto:hello@draftandwire.com?subject=Quote Request&body=${body}`
      return
    }

    setStatus("submitting")
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? "done" : "error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="bg-[var(--paper-2)] border-b border-[var(--rule-strong)]">
      <SectionHead title="Get a Quote" number="4.0" />

      <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
        <div className="px-5 lg:px-8 py-12 lg:border-r border-[var(--rule-strong)]">
          {status === "done" ? (
            <div style={{ animation: "fadeUp 0.6s ease both" }}>
              <p className="bs-display text-4xl lg:text-5xl mb-6">Message sent.</p>
              <p className="text-lg text-[var(--ink-soft)] leading-relaxed max-w-md">
                Thank you for reaching out. We&apos;ll be in touch within one business
                day with a clear scope and quote.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-xl">
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="bs-micro block mb-1">Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label className="bs-micro block mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                    className={fieldCls}
                  />
                </div>
              </div>

              <div>
                <label className="bs-micro block mb-1">Company / Website</label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Optional"
                  className={fieldCls}
                />
              </div>

              <div>
                <label className="bs-micro block mb-1">Service</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={`${fieldCls} appearance-none cursor-pointer ${
                    form.service ? "" : "text-[var(--ink-faint)]"
                  }`}
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="bs-micro block mb-1">What do you need? *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe your project, goal, and any relevant context..."
                  className={`${fieldCls} resize-none`}
                />
              </div>

              {/* Honeypot — hidden from humans, catches bots */}
              <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
                <label>
                  Leave this field empty
                  <input
                    type="text"
                    name="_gotcha"
                    value={form._gotcha}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              {status === "error" && (
                <p className="text-sm text-[var(--ink-soft)]">
                  Something went wrong. Email us directly at{" "}
                  <a
                    href="mailto:hello@draftandwire.com"
                    className="underline underline-offset-2"
                  >
                    hello@draftandwire.com
                  </a>
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group flex items-center justify-between bg-[var(--ink)] text-[var(--paper)] px-6 py-5 text-lg font-medium tracking-tight hover:opacity-85 transition-opacity disabled:opacity-50"
              >
                {status === "submitting" ? "Sending..." : "Send message"}
                <span className="transition-transform group-hover:translate-x-1.5" aria-hidden="true">
                  →
                </span>
              </button>
            </form>
          )}
        </div>

        <Reveal className="px-5 lg:px-8 py-12 border-t lg:border-t-0 border-[var(--rule-strong)]">
          <div className="space-y-8">
            <div>
              <p className="bs-micro mb-2">Direct</p>
              <a
                href="mailto:hello@draftandwire.com"
                className="text-xl font-medium tracking-tight underline underline-offset-4 hover:opacity-60 transition-opacity"
              >
                hello@draftandwire.com
              </a>
            </div>
            <div>
              <p className="bs-micro mb-2">Protocol</p>
              <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                No calls. Response within one business day. Everything in writing —
                brief, drafts, revisions, delivery.
              </p>
            </div>
            <div>
              <p className="bs-micro mb-3">Payment</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {[
                  { icon: <GlyphPayPal className="w-4 h-4" />, label: "PayPal invoice" },
                  { icon: <GlyphWise className="w-4 h-4" />, label: "Wise wire" },
                  { icon: <GlyphTether className="w-4 h-4" />, label: "USDT TRC-20" },
                ].map((m) => (
                  <span
                    key={m.label}
                    className="inline-flex items-center gap-2 border border-[var(--rule-strong)] px-3 py-2 text-sm tracking-tight"
                  >
                    {m.icon}
                    {m.label}
                  </span>
                ))}
              </div>
              <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                Pay before work begins.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
