import type { Metadata } from "next"
import { ServicesIndex } from "@/components/broadsheet/services-index"
import { TickerBar, MicroRow } from "@/components/broadsheet/furniture"

export const metadata: Metadata = {
  title: "Services — Draft & Wire",
  description:
    "Eight content and communications services for startups and online businesses. Research-backed writing, press release distribution, SEO, AEO, and more.",
  alternates: { canonical: "/services/" },
}

export default function ServicesPage() {
  return (
    <main className="pt-14">
      <div className="px-5 lg:px-8 pt-16 lg:pt-24 pb-10">
        <h1 className="bs-display text-[clamp(2.6rem,8vw,7rem)]">
          Eight services.
          <br />
          <span className="opacity-40">One standard.</span>
        </h1>
        <p className="text-xl text-[var(--ink-soft)] max-w-xl leading-relaxed mt-8">
          Every piece of content must pass one test: would a competent editor
          publish this? If not, we revise until it does.
        </p>
      </div>
      <MicroRow left="Index 1.2" right="01 — 08" />
      <ServicesIndex />
      <TickerBar text="Not sure what you need? Tell us your goal." arrow="→" href="/#contact" />
    </main>
  )
}
