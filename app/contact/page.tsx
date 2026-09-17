import type { Metadata } from "next"
import { Contact } from "@/components/broadsheet/contact"
import { MicroRow } from "@/components/broadsheet/furniture"

export const metadata: Metadata = {
  title: "Contact — Draft & Wire",
  description:
    "Get a quote. Tell us what you need and we'll respond within one business day.",
  alternates: { canonical: "/contact/" },
}

export default function ContactPage() {
  return (
    <main className="pt-14">
      <div className="px-5 lg:px-8 pt-16 lg:pt-24 pb-10">
        <h1 className="bs-display text-[clamp(2.6rem,8vw,7rem)]">
          Let&apos;s talk.
          <br />
          <span className="opacity-40">Via email.</span>
        </h1>
        <p className="text-xl text-[var(--ink-soft)] max-w-lg leading-relaxed mt-8">
          Tell us what you need. We&apos;ll respond within one business day with a
          clear scope and quote.
        </p>
      </div>
      <MicroRow left="Contact" right="Currently accepting new projects" />
      <Contact />
    </main>
  )
}
