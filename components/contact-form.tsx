"use client"

import { useState } from "react"

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? ""

const services = [
  "Press Release Writing",
  "Press Release Distribution",
  "SEO Content",
  "AEO Content",
  "Not sure — help me decide",
]

const inputClass =
  "w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black/25 transition-colors placeholder:text-black/25"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle")
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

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
      <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl border border-black/10 bg-white text-black/60 text-sm">
        <div className="w-1.5 h-1.5 rounded-full bg-black/30" />
        Thank you. We&apos;ll be in touch within one business day.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] tracking-widest text-black/30 uppercase block mb-2">
            Name *
          </label>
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
          <label className="text-[11px] tracking-widest text-black/30 uppercase block mb-2">
            Email *
          </label>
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
        <label className="text-[11px] tracking-widest text-black/30 uppercase block mb-2">
          Company / Website
        </label>
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Optional"
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-[11px] tracking-widest text-black/30 uppercase block mb-2">
          Service
        </label>
        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          className={`${inputClass} appearance-none cursor-pointer`}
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
        <label className="text-[11px] tracking-widest text-black/30 uppercase block mb-2">
          What do you need? *
        </label>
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

      {status === "error" && (
        <p className="text-sm text-black/40">
          Something went wrong. Email us directly at hello@draftandwire.com
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="bg-[#111] text-white rounded-full py-3 px-8 text-sm hover:bg-[#333] transition-colors tracking-widest disabled:opacity-50 self-start"
      >
        {status === "submitting" ? "Sending..." : "Send →"}
      </button>
    </form>
  )
}
