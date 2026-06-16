"use client"

import { useState, useEffect } from "react"
import { ArrowRight, ChevronDown, Check } from "lucide-react"

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? ""

const services = [
  "Press Release Writing",
  "Press Release Distribution",
  "SEO Content",
  "AEO Content",
  "Not sure — help me decide",
]

const inputClass =
  "w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-black/80 focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_4px_rgba(0,0,0,0.03)] transition-all placeholder:text-black/30"

const labelClass =
  "text-[11px] tracking-widest text-black/50 uppercase block mb-2.5"

export function ContactForm() {
  const [mounted, setMounted] = useState(false)
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle")
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
    _gotcha: "", // honeypot — humans never see this
  })

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50)
    return () => clearTimeout(t)
  }, [])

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

  if (status === "done") {
    return (
      <div
        className="flex flex-col items-start gap-5 rounded-2xl border border-black/10 bg-white px-8 py-12"
        style={{ animation: "fadeUp 0.6s ease both" }}
      >
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#111]">
          <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="text-2xl font-light tracking-tight mb-2">Message sent.</h3>
          <p className="text-base text-black/50 leading-relaxed max-w-sm">
            Thank you for reaching out. We&apos;ll be in touch within one business day
            with a clear scope and quote.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Company / Website</label>
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Optional"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Service</label>
        <div className="relative">
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${inputClass} appearance-none cursor-pointer pr-10 ${
              form.service ? "text-black/80" : "text-black/30"
            }`}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s} value={s} className="text-black/80">
                {s}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
        </div>
      </div>

      <div>
        <label className={labelClass}>What do you need? *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Describe your project, goal, and any relevant context..."
          className={`${inputClass} resize-none`}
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
        <p className="text-sm text-black/50">
          Something went wrong. Email us directly at{" "}
          <a href="mailto:hello@draftandwire.com" className="underline underline-offset-2 hover:text-black">
            hello@draftandwire.com
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex items-center justify-center bg-[#111] text-white rounded-full h-14 px-8 text-base hover:bg-[#333] transition-colors disabled:opacity-50 self-start"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
        {status !== "submitting" && (
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
        )}
      </button>
    </form>
  )
}
